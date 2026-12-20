// iOS Safari delays :active until it's sure the touch isn't a scroll gesture.
// We use touchstart to apply the pressed state immediately, and release it as soon as the
// touch turns into a scroll (the finger moves) — otherwise the button stays pressed while scrolling.
const MOVE_TOLERANCE = 10 // px, about the distance at which iOS starts scrolling

interface Press {
  btn: HTMLElement
  x: number
  y: number
}

const pressing = new Map<number, Press>()

function release(identifier: number) {
  const press = pressing.get(identifier)
  if (press) {
    press.btn.classList.remove('btn-pressing')
    pressing.delete(identifier)
  }
}

function onTouchStart(e: TouchEvent) {
  for (const touch of e.changedTouches) {
    const btn = (touch.target as Element).closest<HTMLButtonElement>('.btn')
    if (btn && !btn.disabled) {
      pressing.set(touch.identifier, { btn, x: touch.clientX, y: touch.clientY })
      btn.classList.add('btn-pressing')
    }
  }
}

function onTouchMove(e: TouchEvent) {
  for (const touch of e.changedTouches) {
    const press = pressing.get(touch.identifier)
    if (press && Math.hypot(touch.clientX - press.x, touch.clientY - press.y) > MOVE_TOLERANCE) {
      release(touch.identifier)
    }
  }
}

function onTouchEnd(e: TouchEvent) {
  for (const touch of e.changedTouches) {
    release(touch.identifier)
  }
}

// Guard for SSR (Next, Nuxt, SvelteKit, Astro, …), where `document` does not exist.
if (typeof document !== 'undefined') {
  document.addEventListener('touchstart', onTouchStart, { passive: true })
  document.addEventListener('touchmove', onTouchMove, { passive: true })
  document.addEventListener('touchend', onTouchEnd, { passive: true })
  document.addEventListener('touchcancel', onTouchEnd, { passive: true })
}
