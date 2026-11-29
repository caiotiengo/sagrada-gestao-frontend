#!/usr/bin/env node
// Gera a página /tutoriais a partir das capturas.
//
//   node scripts/build-tutorials.mjs [pasta-de-origem]
//
// A pasta de origem (padrão: ~/Documents/SagradaGestao-Tutoriais) tem:
//   capturas/<web|app>/<slug>/manifest.json + os PNGs   (contrato em ESPEC.md)
//   videos/<slug>-<web|app>.mp4                          (opcional)
//
// O script apaga e recria public/tutoriais/ e reescreve src/constants/tutorials.ts.
// Tutorial sem captura nenhuma aparece na página como "Em breve"; plataforma sem
// vídeo mostra só os passos. Precisa do sharp (já vem com o Next) e, para o pôster
// do vídeo, do ffmpeg/ffprobe no PATH (sem eles, o pôster é o primeiro print).

import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import sharp from 'sharp'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SRC = resolve(process.argv[2] || join(homedir(), 'Documents/SagradaGestao-Tutoriais'))
const OUT_PUBLIC = join(ROOT, 'public/tutoriais')
const OUT_TS = join(ROOT, 'src/constants/tutorials.ts')

/** Largura máxima dos prints publicados (px da imagem). App é retrato; web, paisagem. */
const MAX_WIDTH = { app: 720, web: 1600 }
const PLATFORMS = ['app', 'web']

/** Catálogo fixo (ESPEC.md). A ordem aqui é a ordem da página. */
const CATALOG = [
  {
    slug: 'cadastrar-casa',
    title: 'Criar a conta e cadastrar a casa',
    summary: 'Crie a conta grátis e deixe a casa pronta para usar em poucos minutos.',
    audience: 'casa',
  },
  {
    slug: 'chave-pix',
    title: 'Cadastrar a chave PIX da casa',
    summary: 'Coloque a chave PIX da casa para os filhos pagarem direto para ela.',
    audience: 'casa',
  },
  {
    slug: 'convidar-filhos',
    title: 'Convidar os filhos por link',
    summary: 'Gere o link de convite e mande no grupo. Cada um cria o próprio acesso.',
    audience: 'casa',
  },
  {
    slug: 'lancar-mensalidade',
    title: 'Lançar a mensalidade',
    summary: 'Lance a mensalidade de todo mundo de uma vez, sem caderno.',
    audience: 'casa',
  },
  {
    slug: 'marcar-gira',
    title: 'Marcar a gira na agenda (e avisar todo mundo)',
    summary: 'Coloque a gira na agenda e a casa inteira recebe o aviso no celular.',
    audience: 'casa',
  },
  {
    slug: 'baixar-app-entrar',
    title: 'Baixar o app e entrar',
    titleWeb: 'Entrar pelo site',
    summary: 'Instale o app no celular, ou entre pelo site, e acesse a sua casa.',
    audience: 'filhos',
  },
  {
    slug: 'pagar-mensalidade',
    title: 'Pagar a mensalidade e mandar o comprovante',
    summary: 'Veja o que está em aberto, pague no PIX da casa e envie o comprovante.',
    audience: 'filhos',
  },
  {
    slug: 'agenda-avisos',
    title: 'Ver a agenda e os avisos',
    summary: 'Confira as próximas giras, confirme presença e leia os avisos da casa.',
    audience: 'filhos',
  },
]

function fail(msg) {
  console.error(`build-tutorials: ${msg}`)
  process.exit(1)
}

function hasBin(bin) {
  try {
    execFileSync(bin, ['-version'], { stdio: 'ignore' })
    return true
  } catch {
    return false
  }
}
const HAS_FFMPEG = hasBin('ffmpeg') && hasBin('ffprobe')

function videoSize(file) {
  const out = execFileSync('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0:s=x', file,
  ]).toString().trim()
  const [width, height] = out.split('x').map(Number)
  if (!width || !height) throw new Error(`não consegui ler o tamanho de ${file}`)
  return { width, height }
}

/** PNG → WebP, limitado a maxWidth. Devolve o tamanho final. */
async function toWebp(input, output, maxWidth) {
  const { data, info } = await sharp(input)
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer({ resolveWithObject: true })
  writeFileSync(output, data)
  return { width: info.width, height: info.height }
}

function validateManifest(m, file, slug, platform) {
  if (!m || typeof m !== 'object') fail(`${file}: manifest inválido`)
  if (m.slug && m.slug !== slug) fail(`${file}: slug "${m.slug}" diferente da pasta "${slug}"`)
  if (m.platform && m.platform !== platform) fail(`${file}: platform "${m.platform}" diferente da pasta "${platform}"`)
  if (!Array.isArray(m.steps) || m.steps.length === 0) fail(`${file}: sem passos`)
  m.steps.forEach((s, i) => {
    if (!s.file || !s.text) fail(`${file}: passo ${i + 1} sem file ou text`)
  })
}

async function buildPlatform(slug, platform) {
  const dir = join(SRC, 'capturas', platform, slug)
  const manifestFile = join(dir, 'manifest.json')
  if (!existsSync(manifestFile)) return null

  const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'))
  validateManifest(manifest, manifestFile, slug, platform)

  const outDir = join(OUT_PUBLIC, slug, platform)
  mkdirSync(outDir, { recursive: true })

  const steps = []
  for (const [i, s] of manifest.steps.entries()) {
    const input = join(dir, s.file)
    if (!existsSync(input)) fail(`${manifestFile}: falta o arquivo ${s.file}`)
    const meta = await sharp(input).metadata()
    const name = `${String(i + 1).padStart(2, '0')}.webp`
    const size = await toWebp(input, join(outDir, name), MAX_WIDTH[platform])
    const step = {
      text: String(s.text).trim(),
      action: ['click', 'type', 'view'].includes(s.action) ? s.action : 'view',
      image: { src: `/tutoriais/${slug}/${platform}/${name}`, ...size },
    }
    if (s.typed) step.typed = String(s.typed)
    // box vem em px da imagem original; guardamos em fração para valer em qualquer tamanho
    if (Array.isArray(s.box) && s.box.length === 4 && meta.width && meta.height) {
      const [x, y, w, h] = s.box.map(Number)
      const r = (v) => Math.round(v * 10000) / 10000
      step.box = [r(x / meta.width), r(y / meta.height), r(w / meta.width), r(h / meta.height)]
    }
    steps.push(step)
  }

  let video
  const videoIn = join(SRC, 'videos', `${slug}-${platform}.mp4`)
  if (existsSync(videoIn)) {
    const videoOut = join(OUT_PUBLIC, slug, `${platform}.mp4`)
    copyFileSync(videoIn, videoOut)
    const posterOut = join(OUT_PUBLIC, slug, `${platform}-poster.webp`)
    let size
    if (HAS_FFMPEG) {
      size = videoSize(videoIn)
      const frame = join(OUT_PUBLIC, slug, `.${platform}-frame.png`)
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', '0.5', '-i', videoIn, '-frames:v', '1', frame])
      if (!existsSync(frame)) execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', videoIn, '-frames:v', '1', frame])
      await toWebp(frame, posterOut, MAX_WIDTH[platform])
      rmSync(frame)
    } else {
      console.warn(`build-tutorials: sem ffmpeg; pôster de ${slug}-${platform} = primeiro print`)
      size = await toWebp(join(dir, manifest.steps[0].file), posterOut, MAX_WIDTH[platform])
    }
    video = {
      src: `/tutoriais/${slug}/${platform}.mp4`,
      poster: `/tutoriais/${slug}/${platform}-poster.webp`,
      width: size.width,
      height: size.height,
    }
  }

  return { steps, ...(video ? { video } : {}) }
}

async function main() {
  if (!existsSync(SRC)) fail(`pasta de origem não existe: ${SRC}`)
  rmSync(OUT_PUBLIC, { recursive: true, force: true })

  const tutorials = []
  for (const [i, item] of CATALOG.entries()) {
    const platforms = {}
    for (const p of PLATFORMS) {
      const built = await buildPlatform(item.slug, p)
      if (built) platforms[p] = built
    }
    tutorials.push({ number: i + 1, ...item, platforms })
    const got = PLATFORMS.filter((p) => platforms[p])
      .map((p) => `${p}: ${platforms[p].steps.length} passos${platforms[p].video ? ' + vídeo' : ''}`)
      .join(', ')
    console.log(`${String(i + 1).padStart(2)} ${item.slug.padEnd(20)} ${got || 'sem capturas (Em breve)'}`)
  }

  const header = `// ARQUIVO GERADO por scripts/build-tutorials.mjs. Não edite à mão:
// rode \`node scripts/build-tutorials.mjs [pasta-das-capturas]\`.
// Sem imports de runtime: é lido também pelo sitemap.

export type TutorialPlatform = 'app' | 'web'
export type TutorialAudience = 'casa' | 'filhos'

export interface TutorialImage {
  src: string
  width: number
  height: number
}

export interface TutorialStep {
  text: string
  action: 'click' | 'type' | 'view'
  image: TutorialImage
  /** Texto digitado (action "type"). */
  typed?: string
  /** Área a tocar/clicar, em fração da imagem: [x, y, largura, altura]. */
  box?: [number, number, number, number]
}

export interface TutorialVideo extends TutorialImage {
  poster: string
}

export interface TutorialContent {
  steps: TutorialStep[]
  video?: TutorialVideo
}

export interface Tutorial {
  number: number
  slug: string
  title: string
  /** Título na versão Computador, quando muda. */
  titleWeb?: string
  summary: string
  audience: TutorialAudience
  platforms: Partial<Record<TutorialPlatform, TutorialContent>>
}

`
  const body = `export const TUTORIALS: Tutorial[] = ${JSON.stringify(tutorials, null, 2)}\n`
  mkdirSync(dirname(OUT_TS), { recursive: true })
  writeFileSync(OUT_TS, header + body)
  console.log(`\nescrito ${OUT_TS.replace(ROOT + '/', '')} e public/tutoriais/ (origem: ${SRC})`)
}

main().catch((err) => fail(err.stack || String(err)))
