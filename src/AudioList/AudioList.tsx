import { useWPAudio, type AudioItem as AudioCard } from './useWPAudio'


function AudioCard({ item }: { item: AudioCard }) {
    return (
        <li key={item.id}>{item.title} {item.tags.join(', ')}</li>
    )
}

export function AudioList() {
  const { audioTracks, isLoading, error } = useWPAudio();

  if (isLoading) return <div>Loading audio tracks...</div>
  if (error) return <div>Error loading audio tracks.</div>

  return (
    <ul>
      {audioTracks?.map((item) => (
        <AudioCard key={item.id} item={item} />))}
    </ul>
  )
}