import { Link } from 'react-router'
import {
  formatDate,
  getDate,
  getDisplayName,
  getId,
  getPostAuthor,
  getPostContent,
  getPostTitle,
  getPostUserId,
} from '../lib/postUtils'

export function PostCard({ post }) {
  const postId = getId(post)
  const author = getPostAuthor(post)
  const userId = getPostUserId(post)

  return (
    <article className="post-card">
      <div className="post-meta">
        {userId ? (
          <Link to={`/users/${userId}`}>{getDisplayName(author)}</Link>
        ) : (
          <span>{getDisplayName(author)}</span>
        )}
        <span>{formatDate(getDate(post))}</span>
      </div>
      <h2>
        <Link to={`/posts/${postId}`}>{getPostTitle(post)}</Link>
      </h2>
      <p className="post-preview">{getPostContent(post)}</p>
      <Link className="read-link" to={`/posts/${postId}`}>
        Read full post
      </Link>
    </article>
  )
}
