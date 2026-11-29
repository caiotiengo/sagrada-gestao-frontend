import type { TutorialPlatform } from '@/constants/tutorials'

export const PLATFORM_STORAGE_KEY = 'sg-tutoriais-plataforma'
export const PLATFORM_ATTR = 'data-tut-platform'

/**
 * Script inline (antes da pintura): escolhe o painel pela preferência salva ou,
 * na falta dela, pelo aparelho (celular → Celular). Fica em string porque roda
 * fora do React; a mesma regra está em `preferredPlatform` (platform-switch).
 */
export function platformPrePaintScript(available: TutorialPlatform[]): string {
  return `(function(){var a=${JSON.stringify(available)},p=null;try{p=localStorage.getItem(${JSON.stringify(PLATFORM_STORAGE_KEY)})}catch(e){}if(a.indexOf(p)<0){p=/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)?'app':'web'}if(a.indexOf(p)<0){p=a[0]}document.documentElement.setAttribute(${JSON.stringify(PLATFORM_ATTR)},p)})()`
}
