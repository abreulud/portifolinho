import type { Directive } from 'vue'

const observers = new WeakMap<HTMLElement, IntersectionObserver>()

// v-reveal="atraso em ms": o elemento sobe e aparece quando entra na tela.
// O estilo fica em .reveal / .is-visible no main.css.
export const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(element, binding) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !('IntersectionObserver' in window)) return

    element.classList.add('reveal')
    element.style.setProperty('--reveal-delay', `${binding.value ?? 0}ms`)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        element.classList.add('is-visible')
        observer.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    )

    observer.observe(element)
    observers.set(element, observer)
  },

  unmounted(element) {
    observers.get(element)?.disconnect()
  }
}
