import { onBeforeUnmount, watch, type Ref } from 'vue'

export function usePageTitle(title: Ref<string | undefined>) {
  const siteTitle = document.title

  watch(
    title,
    (value) => {
      document.title = value ? `${value} | Ludmilla Abreu` : siteTitle
    },
    { immediate: true }
  )

  onBeforeUnmount(() => {
    document.title = siteTitle
  })
}
