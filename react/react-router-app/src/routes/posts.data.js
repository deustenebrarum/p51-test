import { redirect } from 'react-router'
import { actionError } from '../lib/actionError'
import { sortNewest } from '../lib/postUtils'
import { createPost, getPosts, getStoredSession } from '../services/api'

export async function postsLoader() {
  try {
    const posts = sortNewest(await getPosts())
    return { posts, loadError: null }
  } catch (error) {
    return { posts: [], loadError: error.message || 'Could not load posts' }
  }
}

export async function createPostAction({ request }) {
  const session = getStoredSession()

  if (!session.accessToken) {
    return redirect('/login')
  }

  const formData = await request.formData()

  try {
    await createPost({
      title: formData.get('title'),
      content: formData.get('content'),
    })
    return redirect('/')
  } catch (error) {
    return actionError(error)
  }
}
