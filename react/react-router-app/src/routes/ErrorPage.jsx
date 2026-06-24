import { Link, isRouteErrorResponse, useRouteError } from 'react-router'

export function ErrorPage() {
  const error = useRouteError()
  const title = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : 'Application error'
  const message = isRouteErrorResponse(error)
    ? error.data
    : error?.message || 'Unexpected failure'

  return (
    <div className="app-shell">
      <main className="error-page">
        <h1>{title}</h1>
        <p>{message}</p>
        <Link className="primary-button" to="/">
          Back to posts
        </Link>
      </main>
    </div>
  )
}
