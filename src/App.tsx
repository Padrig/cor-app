import './App.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AudioList } from './AudioList/AudioList'

function App() {
  const queryClient = new QueryClient()
  return (
    <QueryClientProvider client={queryClient}>
      <>
        <h1>App CMT</h1>
        <div className="card">
          <h2>Caneuon</h2>
          <AudioList />
        </div>
      </>
    </QueryClientProvider>
  )
}

export default App
