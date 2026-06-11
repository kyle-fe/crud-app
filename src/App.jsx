import 'react-toastify/dist/ReactToastify.css'
import { ErrorBoundary } from 'react-error-boundary'
import { ToastContainer } from 'react-toastify'
import { TaskProvider } from './context/TaskContext'
import { TasksPage } from './pages/TasksPage'
import './styles/app.css'

function ErrorFallback({ error }) {
  return (
    <main className="error-fallback" role="alert">
      <p className="eyebrow">应用错误</p>
      <h1>页面暂时无法显示</h1>
      <p>{error.message || '发生了未知错误，请重新加载页面。'}</p>
      <button onClick={() => window.location.reload()} type="button">
        重新加载
      </button>
    </main>
  )
}

function App() {
  return (
    <>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <TaskProvider>
          <TasksPage />
        </TaskProvider>
      </ErrorBoundary>
      <ToastContainer position="bottom-right" />
    </>
  )
}

export default App
