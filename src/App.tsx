import { useState } from 'react'
import './App.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AudioList } from './AudioList/AudioList'
import { AudioPlayer } from './AudioList/AudioPlayer'
import type { AudioItem } from './AudioList/useWPAudio'

function App() {
  const queryClient = new QueryClient()
  const [selectedAudio, setSelectedAudio] = useState<AudioItem | null>(null)

  return (
    <QueryClientProvider client={queryClient}>
      <>
        <h1>App CMT</h1>
        <div className="card">
          <h2>Caneuon</h2>

          <AudioList onSelect={setSelectedAudio} />
          <AudioPlayer
            src={selectedAudio?.url}
            type={selectedAudio?.mimeType}
          />
        </div>
      </>
    </QueryClientProvider>
  )
}

export default App
