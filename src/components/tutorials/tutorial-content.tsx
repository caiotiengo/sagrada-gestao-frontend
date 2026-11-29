import Image from 'next/image'
import { Keyboard } from 'lucide-react'

import type { TutorialContent, TutorialPlatform, TutorialVideo } from '@/constants/tutorials'
import { cn } from '@/lib/utils'

function Video({ video, platform, title }: { video: TutorialVideo; platform: TutorialPlatform; title: string }) {
  const vertical = video.height > video.width
  const player = (
    <video
      controls
      playsInline
      preload="metadata"
      poster={video.poster}
      width={video.width}
      height={video.height}
      aria-label={`Vídeo: ${title}`}
      className="block h-auto w-full bg-black"
    >
      <source src={video.src} type="video/mp4" />
      Seu navegador não toca este vídeo. Os passos estão logo abaixo.
    </video>
  )
  return (
    <figure className="mb-10">
      {vertical ? (
        // App: vídeo em pé, numa moldura do tamanho de um celular
        <div className="mx-auto w-full max-w-[300px] rounded-[2.4rem] bg-gradient-to-b from-[#3a3b66] via-[#1d1e40] to-[#2b2c55] p-1.5 shadow-[0_30px_80px_-20px_rgb(8_9_30/0.6)] ring-1 ring-white/15">
          <div className="overflow-hidden rounded-[2.1rem] border-[6px] border-black bg-black">{player}</div>
        </div>
      ) : (
        <div className="landing-browser overflow-hidden rounded-xl shadow-2xl shadow-[#0e0f2a]/25 sm:rounded-2xl">{player}</div>
      )}
      <figcaption className="mt-3 text-center text-xs text-sg-muted">
        {platform === 'app' ? 'No celular' : 'No computador'}, com dados de uma casa de exemplo.
      </figcaption>
    </figure>
  )
}

function Shot({
  image,
  alt,
  box,
  platform,
}: {
  image: TutorialContent['steps'][number]['image']
  alt: string
  box?: [number, number, number, number]
  platform: TutorialPlatform
}) {
  return (
    <div
      className={cn(
        'relative overflow-hidden border border-sg-line bg-sg-card shadow-lg',
        platform === 'app' ? 'mx-auto w-full max-w-[260px] rounded-[1.6rem]' : 'rounded-xl sm:rounded-2xl',
      )}
    >
      <Image
        src={image.src}
        alt={alt}
        width={image.width}
        height={image.height}
        sizes={platform === 'app' ? '260px' : '(min-width: 1024px) 720px, 92vw'}
        className="block h-auto w-full"
      />
      {box && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute rounded-lg ring-4 ring-sg-gold ring-offset-2 ring-offset-transparent motion-safe:animate-pulse"
          style={{
            left: `${box[0] * 100}%`,
            top: `${box[1] * 100}%`,
            width: `${box[2] * 100}%`,
            height: `${box[3] * 100}%`,
          }}
        />
      )}
    </div>
  )
}

/** Vídeo (quando houver) e os passos numerados de uma plataforma. */
export function TutorialPlatformContent({
  content,
  platform,
  title,
}: {
  content: TutorialContent
  platform: TutorialPlatform
  title: string
}) {
  return (
    <>
      {content.video && <Video video={content.video} platform={platform} title={title} />}
      <h2 className="font-display text-3xl font-medium">Passo a passo</h2>
      <ol className="mt-6 space-y-6">
        {content.steps.map((step, i) => (
          <li
            key={step.image.src}
            className={cn(
              'landing-card grid grid-cols-[minmax(0,1fr)] gap-5 rounded-3xl p-5 sm:p-6',
              platform === 'app' && 'md:grid-cols-[minmax(0,1fr)_260px] md:items-center',
            )}
          >
            <div className="flex min-w-0 gap-4">
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sg-gold font-mono text-sm font-bold text-[#1b1c45]"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <div className="min-w-0 pt-1.5">
                <p className="text-lg leading-snug font-medium text-pretty">
                  <span className="sr-only">Passo {i + 1}: </span>
                  {step.text}
                </p>
                {step.typed && (
                  <p className="mt-2 inline-flex max-w-full items-start gap-1.5 rounded-lg bg-sg-alt px-2.5 py-1 text-sm text-sg-muted">
                    <Keyboard className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 [overflow-wrap:anywhere]">
                      Exemplo: <span className="font-mono text-sg-fg">{step.typed}</span>
                    </span>
                  </p>
                )}
              </div>
            </div>
            <Shot image={step.image} alt={step.text} box={step.box} platform={platform} />
          </li>
        ))}
      </ol>
    </>
  )
}
