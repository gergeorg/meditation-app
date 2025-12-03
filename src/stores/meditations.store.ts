import { API_ROUTES, http } from '@/api';
import type { IMeditation, IMeditationsResponse } from '@/interfaces/meditations.interface';
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useMeditationsStore = defineStore('meditations', () => {
  const meditations = ref<IMeditation[]>([])

  const fetchMeditations = async () => {
    const { data } = await http.get<IMeditationsResponse>(API_ROUTES.meditations)
    meditations.value = data.data.meditations;
  };

  return { meditations, fetchMeditations }
})
