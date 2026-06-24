import { RouterProvider, createBrowserRouter } from 'react-router'
import './App.css'
import { loginAction, registerAction } from './routes/auth.data'
import { AuthPage } from './routes/AuthPage'
import { ErrorPage } from './routes/ErrorPage'
import { logoutAction } from './routes/logoutAction'
import { postLoader } from './routes/post.data'
import { PostPage } from './routes/PostPage'
import { createPostAction, postsLoader } from './routes/posts.data'
import { PostsPage } from './routes/PostsPage'
import { rootLoader } from './routes/root.data'
import { RootLayout } from './routes/RootLayout'
import { userLoader } from './routes/user.data'
import { UserPage } from './routes/UserPage'

const router = createBrowserRouter([
  {
    id: 'root',
    path: '/',
    loader: rootLoader,
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        loader: postsLoader,
        action: createPostAction,
        element: <PostsPage />,
      },
      {
        path: 'login',
        action: loginAction,
        element: <AuthPage mode="login" />,
      },
      {
        path: 'register',
        action: registerAction,
        element: <AuthPage mode="register" />,
      },
      {
        path: 'logout',
        action: logoutAction,
      },
      {
        path: 'posts/:postId',
        loader: postLoader,
        element: <PostPage />,
      },
      {
        path: 'users/:userId',
        loader: userLoader,
        element: <UserPage />,
      },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
