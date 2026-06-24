import {
  Form,
  Link,
  useActionData,
  useLoaderData,
  useNavigation,
  useRouteLoaderData,
} from 'react-router'
import { PostCard } from '../components/PostCard'
import { getId } from '../lib/postUtils'

export function PostsPage() {
  const { posts, loadError } = useLoaderData()
  const session = useRouteLoaderData('root')
  const actionData = useActionData()
  const navigation = useNavigation()
  const isSubmitting = navigation.state === 'submitting'

  return (
    <div className="content-grid">
      <section className="composer-panel" aria-labelledby="composer-title">
        <div>
          <p className="eyebrow">Newest first</p>
          <h1 id="composer-title">Public posts</h1>
        </div>
        {session?.accessToken ? (
          <Form method="post" className="post-form">
            {actionData?.error ? (
              <p className="form-error" role="alert">
                {actionData.error}
              </p>
            ) : null}
            <label>
              Title
              <input name="title" type="text" maxLength="120" required />
            </label>
            <label>
              Content
              <textarea name="content" rows="5" required />
            </label>
            <button type="submit" className="primary-button" disabled={isSubmitting}>
              {isSubmitting ? 'Publishing...' : 'Create post'}
            </button>
          </Form>
        ) : (
          <div className="auth-callout">
            <p>Log in to create a new post.</p>
            <Link className="primary-button" to="/login">
              Log in
            </Link>
          </div>
        )}
      </section>

      <section className="feed" aria-label="Post feed">
        {loadError ? (
          <p className="form-error" role="alert">
            {loadError}
          </p>
        ) : null}
        {posts.length ? (
          posts.map((post) => <PostCard key={getId(post)} post={post} />)
        ) : (
          <p className="empty-state">No posts yet.</p>
        )}
      </section>
    </div>
  )
}
