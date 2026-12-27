export const useLanguageStore = defineStore('languageStore', () =>{
  const isPortuguese = ref(true)

  function toggleLanguage(value: boolean) {
    isPortuguese.value = value
  }

  // Hero
  const heroText = computed(() => isPortuguese.value ? 'VOCÊ ESCOLHE O TEMA.' : 'YOU CHOOSE THE TOPIC.')
  const heroTitle = computed(() => isPortuguese.value ? 'Você se acha um especialista?' : 'Are you an expert?')
  const heroTitleLime = computed(() => isPortuguese.value ? 'Então prove.' : 'Then prove it.')
  const heroSubtitle = computed(() => isPortuguese.value ? 'Escolha um tema e responda uma serie questões para provar seu conhecimento.' : 'Choose a topic and answer a series of questions to prove your knowledge.')
  const heroSubtitle2 = computed(() => isPortuguese.value ? 'Pronto para provar o que você sabe?' : 'Ready to prove what you know?')
  const heroButton = computed(() => isPortuguese.value ? '⚡ Jogar →' : '⚡ Play →')

  return { isPortuguese, heroTitle, heroTitleLime, heroSubtitle, heroSubtitle2, heroButton, heroText, toggleLanguage }
})