import { getPost } from '../services/api'

export async function postLoader({ params }) {
  const post = await getPost(params.postId)

  if (!post) {
    throw new Response('Post not found', { status: 404 })
  }

  return { post }
}
