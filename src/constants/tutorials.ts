// ARQUIVO GERADO por scripts/build-tutorials.mjs. Não edite à mão:
// rode `node scripts/build-tutorials.mjs [pasta-das-capturas]`.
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

export const TUTORIALS: Tutorial[] = [
  {
    "number": 1,
    "slug": "cadastrar-casa",
    "title": "Criar a conta e cadastrar a casa",
    "summary": "Crie a conta grátis e deixe a casa pronta para usar em poucos minutos.",
    "audience": "casa",
    "platforms": {}
  },
  {
    "number": 2,
    "slug": "chave-pix",
    "title": "Cadastrar a chave PIX da casa",
    "summary": "Coloque a chave PIX da casa para os filhos pagarem direto para ela.",
    "audience": "casa",
    "platforms": {}
  },
  {
    "number": 3,
    "slug": "convidar-filhos",
    "title": "Convidar os filhos por link",
    "summary": "Gere o link de convite e mande no grupo. Cada um cria o próprio acesso.",
    "audience": "casa",
    "platforms": {}
  },
  {
    "number": 4,
    "slug": "lancar-mensalidade",
    "title": "Lançar a mensalidade",
    "summary": "Lance a mensalidade de todo mundo de uma vez, sem caderno.",
    "audience": "casa",
    "platforms": {}
  },
  {
    "number": 5,
    "slug": "marcar-gira",
    "title": "Marcar a gira na agenda (e avisar todo mundo)",
    "summary": "Coloque a gira na agenda e a casa inteira recebe o aviso no celular.",
    "audience": "casa",
    "platforms": {}
  },
  {
    "number": 6,
    "slug": "baixar-app-entrar",
    "title": "Baixar o app e entrar",
    "titleWeb": "Entrar pelo site",
    "summary": "Instale o app no celular, ou entre pelo site, e acesse a sua casa.",
    "audience": "filhos",
    "platforms": {}
  },
  {
    "number": 7,
    "slug": "pagar-mensalidade",
    "title": "Pagar a mensalidade e mandar o comprovante",
    "summary": "Veja o que está em aberto, pague no PIX da casa e envie o comprovante.",
    "audience": "filhos",
    "platforms": {}
  },
  {
    "number": 8,
    "slug": "agenda-avisos",
    "title": "Ver a agenda e os avisos",
    "summary": "Confira as próximas giras, confirme presença e leia os avisos da casa.",
    "audience": "filhos",
    "platforms": {}
  }
]
