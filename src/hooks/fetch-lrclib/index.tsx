import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export type LrcLibRes = {
  id: number
  name: string
  trackName: string
  artistName: string
  albumName: string
  duration: number
  instrumental: boolean
  plainLyrics: string
  syncedLyrics: string
}

async function fetchData(title: string) {
  const fmtTitle = title
    .replaceAll(" ", "+")

  const response = await axios.get<LrcLibRes[]>(`https://lrclib.net/api/search?q=${fmtTitle}`)

  return response
}

export function useLrclib(title: string) {
  return useQuery({
    queryKey: ['lrclib', title],
    queryFn: async () => await fetchData(title),
  })
}
