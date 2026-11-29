import { TUTORIALS, type Tutorial, type TutorialAudience, type TutorialPlatform } from './tutorials'

export const TUTORIAL_AUDIENCES: { id: TutorialAudience; label: string; intro: string }[] = [
  { id: 'casa', label: 'Para quem cuida da casa', intro: 'Liderança, tesouraria e quem organiza a casa.' },
  { id: 'filhos', label: 'Para os filhos', intro: 'Quem é da casa e usa o app ou o site no dia a dia.' },
]

export const PLATFORM_LABELS: Record<TutorialPlatform, string> = { app: 'Celular', web: 'Computador' }

/** Plataformas na ordem do seletor. */
export const PLATFORM_ORDER: TutorialPlatform[] = ['app', 'web']

export function tutorialPlatforms(t: Tutorial): TutorialPlatform[] {
  return PLATFORM_ORDER.filter((p) => t.platforms[p])
}

/** Tutorial publicado = tem captura em pelo menos uma plataforma. */
export function isPublished(t: Tutorial): boolean {
  return tutorialPlatforms(t).length > 0
}

export const PUBLISHED_TUTORIALS: Tutorial[] = TUTORIALS.filter(isPublished)

export function getTutorial(slug: string): Tutorial | undefined {
  return PUBLISHED_TUTORIALS.find((t) => t.slug === slug)
}

/** Anterior e próximo entre os publicados, na ordem do catálogo. */
export function tutorialNeighbors(slug: string): { prev?: Tutorial; next?: Tutorial } {
  const i = PUBLISHED_TUTORIALS.findIndex((t) => t.slug === slug)
  if (i < 0) return {}
  return { prev: PUBLISHED_TUTORIALS[i - 1], next: PUBLISHED_TUTORIALS[i + 1] }
}

/** Páginas de tutorial para o sitemap. */
export const TUTORIAL_PATHS: string[] = PUBLISHED_TUTORIALS.map((t) => `/tutoriais/${t.slug}`)
