import { ref } from 'vue'
import { menuAwal } from './data/menu.js'

export const menu = ref([...menuAwal])

export function hapusCard(id) {
  menu.value = menu.value.filter((m) => m.id !== id)
}

export function tambahMenu(data) {
  menu.value.push({ id: Date.now(), ...data })
}

export function updateMenu(id, dataBaru) {
  const index = menu.value.findIndex((item) => item.id === Number(id))
  if (index !== -1) {
    menu.value[index] = { id: Number(id), ...dataBaru }
  }
}