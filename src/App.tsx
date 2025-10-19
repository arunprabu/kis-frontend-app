import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { UserList } from '@/components/UserList'
import { ErrorBoundary } from '@/components/ui'
import './App.css'

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: (failureCount, error: any) => {
        // Don't retry on 4xx errors
        if (error?.status >= 400 && error?.status < 500) {
          return false
        }
        return failureCount < 3
      },
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <div className="min-h-screen bg-gray-50">
          <header className="bg-white shadow">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
              <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                {import.meta.env.VITE_APP_NAME || 'KIS Frontend App'}
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Modern React application with TypeScript, Tailwind CSS, and
                TanStack Query
              </p>
            </div>
          </header>
          <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <UserList />
          </main>
        </div>
      </ErrorBoundary>
    </QueryClientProvider>
  )
}

export default App
