export const useBasicStore = defineStore('basicStore', () =>{
  const scoore = ref(50)
  function updateScoore(points: number) {
    scoore.value = points
  }
  return { scoore, updateScoore }
})