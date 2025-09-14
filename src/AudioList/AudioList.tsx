import { useWPAudio, type AudioItem as AudioCard, type AudioItem } from './useWPAudio'


function AudioCard({ item }: { item: AudioCard }) {
    return (
      <article key={item.id}>
        {item.title} {item.tags.join(', ')}
      </article>
    )
}

interface AudioListProps {
    onSelect: (item: AudioItem) => void
}

export function AudioList({ onSelect }: AudioListProps) {
  const { audioTracks, isLoading, error } = useWPAudio();

  if (isLoading) return <div>Loading audio tracks...</div>
  if (error) return <div>Error loading audio tracks.</div>

  return (
    <ul>
      {audioTracks?.map((item) => (
        <div key={item.id} onClick={() => onSelect(item)}>
          <AudioCard item={item} />
        </div>
      ))}
    </ul>
  )
}