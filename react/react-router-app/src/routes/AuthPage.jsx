import {
  Form,
  Link,
  useActionData,
  useNavigation,
} from 'react-router'

export function AuthPage({ mode }) {
  const actionData = useActionData()
  const navigation = useNavigation()
  const isLogin = mode === 'login'
  const isSubmitting = navigation.state === 'submitting'

  return (
    <section className="auth-page">
      <div className="auth-panel">
        <p className="eyebrow">{isLogin ? 'Welcome back' : 'Join the feed'}</p>
        <h1>{isLogin ? 'Log in' : 'Create account'}</h1>
        <Form method="post" className="auth-form">
          {actionData?.error ? (
            <p className="form-error" role="alert">
              {actionData.error}
            </p>
          ) : null}
          {!isLogin ? (
            <>
              <label>
                Name
                <input name="name" type="text" autoComplete="name" required />
              </label>
              <label>
                Username
                <input name="username" type="text" autoComplete="username" required />
              </label>
            </>
          ) : null}
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              minLength="6"
              required
            />
          </label>
          <button type="submit" className="primary-button" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : isLogin ? 'Log in' : 'Register'}
          </button>
        </Form>
        <p className="auth-switch">
          {isLogin ? 'Need an account?' : 'Already registered?'}{' '}
          <Link to={isLogin ? '/register' : '/login'}>
            {isLogin ? 'Register' : 'Log in'}
          </Link>
        </p>
      </div>
    </section>
  )
}
