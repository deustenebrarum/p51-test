import { Form, Link, NavLink, Outlet, useRouteLoaderData } from 'react-router'
import { getId } from '../lib/postUtils'

export function RootLayout() {
  const session = useRouteLoaderData('root')

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/">
          Threadline
        </Link>
        <nav className="nav-links" aria-label="Primary navigation">
          <NavLink to="/">Posts</NavLink>
          {session?.user ? (
            <Link to={`/users/${getId(session.user)}`}>Profile</Link>
          ) : null}
        </nav>
        <div className="session-actions">
          {session?.accessToken ? (
            <Form action="/logout" method="post">
              <button type="submit" className="ghost-button">
                Log out
              </button>
            </Form>
          ) : (
            <>
              <Link className="ghost-button" to="/login">
                Log in
              </Link>
              <Link className="primary-button" to="/register">
                Register
              </Link>
            </>
          )}
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
