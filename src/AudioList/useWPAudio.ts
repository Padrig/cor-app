import axios from 'axios'
import { useQuery } from '@tanstack/react-query'

const pageSize = 100

const url = `https://cormeibiontaf.cymru/wp-json/wp/v2/media?media_type=audio&per_page=${pageSize}`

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
    mimeType: string
    tags: string[]
}

function parseHtmlEntities(str: string): string {
    return str.replace(/&#([0-9]{1,3});/gi, function(_: string, numStr: string) {
        const num = Number(numStr);
        return String.fromCharCode(num);
    });
}

const fetchAudioMedia = async (page: number): Promise<WPMediaItem[]> => {
  const res = await axios.get(`${url}&page=${page}`)
  // const total = res.headers['x-wp-total']
  const totalPages = Number(res.headers['x-wp-totalpages'])
  if (page === totalPages) {
    return res.data
  }
  const nextPageData = await fetchAudioMedia(page + 1)

  return [...res.data, ...nextPageData]

}

export function useWPAudio() {
  const { data = [], ...rest } = useQuery({
    queryKey: ['audioMedia'],
    queryFn: () => fetchAudioMedia(1)
  });

  const audioTracks = data.map(item => ({
    id: item.id,
    title: parseHtmlEntities(item.title.rendered),
    url: item.source_url,
    mimeType: item.mime_type,
    tags: item.class_list.filter(cls => cls.startsWith('attachment_tag-')).map(cls => cls.replace('attachment_tag-', '')),
  }));
  return { audioTracks, ...rest }
}
