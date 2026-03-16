import { reactive } from 'vue'

export const store = reactive({
  selectedExpert: 'Stress, anxiété ou mal-être',
  setSelectedExpert(expert) {
    this.selectedExpert = expert
  }
})
