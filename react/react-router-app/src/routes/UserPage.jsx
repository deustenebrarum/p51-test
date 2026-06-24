import { useLoaderData } from 'react-router'
import { PostCard } from '../components/PostCard'
import {
  getDisplayName,
  getId,
} from '../lib/postUtils'

export function UserPage() {
  const { user, posts } = useLoaderData()

  return (
    <div className="profile-page">
      <section className="profile-header">
        <p className="eyebrow">Profile</p>
        <h1>{getDisplayName(user)}</h1>
        {user?.email ? <p>{user.email}</p> : null}
      </section>
      <section className="feed" aria-label={`${getDisplayName(user)} posts`}>
        {posts.length ? (
          posts.map((post) => <PostCard key={getId(post)} post={post} />)
        ) : (
          <p className="empty-state">This user has not posted yet.</p>
        )}
      </section>
    </div>
  )
}
