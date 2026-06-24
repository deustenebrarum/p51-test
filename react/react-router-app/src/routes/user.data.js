import { getPostUserId, sortNewest } from '../lib/postUtils'
import { getPosts, getUser } from '../services/api'

export async function userLoader({ params }) {
  const [user, posts] = await Promise.all([getUser(params.userId), getPosts()])
  const userPosts = sortNewest(
    posts.filter((post) => String(getPostUserId(post)) === String(params.userId)),
  )

  return {
    user,
    posts: user?.posts || user?.postList || userPosts,
  }
}
