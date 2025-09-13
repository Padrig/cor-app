import axios from 'axios'
import { useQuery } from '@tanstack/react-query'

const url = 'https://cormeibiontaf.cymru/wp-json/wp/v2/media?media_type=audio'

type WPMediaItem = {
  id: number
  title: { rendered: string }
  source_url: string
  date: string
  date_modified: string
  slug: string
  class_list: string[]
  mime_type: string
  media_details: {
    data_format: string
    mime_type: string
    length: number
    length_formatted: string
    filesize: number
    album: string
    artist: string
  }
}

export type AudioItem = {
    id: number
    title: string
    url: string
    tags: string[]
}

const fetchAudioMedia = async (): Promise<WPMediaItem[]> => {
  const res = await axios.get(url)
  return res.data
}

export function useWPAudio() {
  const { data = [], ...rest } = useQuery({
    queryKey: ['audioMedia'],
    queryFn: fetchAudioMedia
  });
  const audioTracks = data.map(item => ({
    id: item.id,
    title: item.title.rendered,
    url: item.source_url,
    tags: item.class_list.filter(cls => cls.startsWith('attachment_tag-')).map(cls => cls.replace('attachment_tag-', '')),
  }));
  return { audioTracks, ...rest }
}
