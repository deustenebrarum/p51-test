import { getStoredSession } from '../services/api'

export async function rootLoader() {
  return getStoredSession()
}
