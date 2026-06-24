import { redirect } from 'react-router'
import { clearSession } from '../services/api'

export async function logoutAction() {
  clearSession()
  return redirect('/login')
}
