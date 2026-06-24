import { Link, useLoaderData } from 'react-router'
import {
  formatDate,
  getDate,
  getDisplayName,
  getPostAuthor,
  getPostContent,
  getPostTitle,
  getPostUserId,
} from '../lib/postUtils'

export function PostPage() {
  const { post } = useLoaderData()
  const author = getPostAuthor(post)
  const userId = getPostUserId(post)

  return (
    <article className="detail-page">
      <div className="post-meta">
        {userId ? (
          <Link to={`/users/${userId}`}>{getDisplayName(author)}</Link>
        ) : (
          <span>{getDisplayName(author)}</span>
        )}
        <span>{formatDate(getDate(post))}</span>
      </div>
      <h1>{getPostTitle(post)}</h1>
      <p className="full-content">{getPostContent(post)}</p>
    </article>
  )
}
