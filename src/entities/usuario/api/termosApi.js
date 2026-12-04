import { http } from '@/shared/api/http'

export async function consultarStatusTermos() {
  const { data } = await http.get('/termos/status')
  return data
}

export async function registrarAceiteTermos() {
  const { data } = await http.post('/termos/aceite')
  return data
}
