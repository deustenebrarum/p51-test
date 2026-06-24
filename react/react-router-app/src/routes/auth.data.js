import { redirect } from 'react-router'
import { actionError } from '../lib/actionError'
import { loginUser, registerUser } from '../services/api'

export async function loginAction({ request }) {
  const formData = await request.formData()

  try {
    await loginUser({
      email: formData.get('email'),
      password: formData.get('password'),
    })
    return redirect('/')
  } catch (error) {
    return actionError(error)
  }
}

export async function registerAction({ request }) {
  const formData = await request.formData()

  try {
    await registerUser({
      name: formData.get('name'),
      username: formData.get('username'),
      email: formData.get('email'),
      password: formData.get('password'),
    })
    return redirect('/')
  } catch (error) {
    return actionError(error)
  }
}
