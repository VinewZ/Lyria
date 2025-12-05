import { useLrclib } from '@/hooks/fetch-lrclib';
import { Loading } from './components/loading';
import { Error } from './components/error';
import { TitleTabs } from './components/title-tabs';
import { Lyrics } from './components/lyrics';
import { useState, useMemo, useEffect } from 'react';
import { useYouTubeVideo } from '@/hooks/use-youtube';
import Box from '@mui/material/Box';
import IButton from '@mui/material/IconButton';
import { keyframes } from "@emotion/react";
import SyncIcon from '@mui/icons-material/Sync';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useYouTubeTheme } from '@/hooks/use-youtube-theme';

function cleanTitle(title: string) {
  return title
    .toLowerCase()
    // remove ( ... ) and [ ... ]
    .replace(/\(.*?\)|\[.*?\]/g, " ")
    // remove keywords like official, audio, mv, hd, lyric, etc.
    .replace(/\b(official|video|audio|mv|hd|remastered|performance|clip|lyric|lyrics)\b/gi, " ")
    // remove feat indicators but keep featured artist name
    .replace(/\b(feat|ft|featuring)\b\.?/gi, " ")
    // replace separators with space
    .replace(/[-–_|]/g, " ")
    // collapse multiple spaces
    .replace(/\s+/g, " ")
    .trim();
}

const spin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(-360deg);
  }
`;

export function Main() {
  const ytVideo = useYouTubeVideo()
  const ytTheme = useYouTubeTheme();

  const muiTheme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: ytTheme,
        },
      }),
    [ytTheme]
  );

  const sanitizedTitle = useMemo(() => cleanTitle(ytVideo.title), [ytVideo.title]);

  const { data: lrc, isLoading, isFetching, isError, refetch } = useLrclib(sanitizedTitle)
  const [activeLyric, setActiveLyric] = useState<number | undefined>()

  useEffect(() => {
    const hasActiveLyric = lrc?.data?.some(item => item.id === activeLyric);
    if (lrc?.data?.length && !hasActiveLyric) {
      setActiveLyric(lrc.data[0].id);
    }
  }, [lrc, activeLyric]);

  const titles = useMemo(() => (
    lrc?.data.map(item => ({
      title: item.name,
      id: item.id,
      albumName: item.albumName,
      hasSyncLyric: Boolean(item.syncedLyrics)
    })) || []
  ), [lrc])

  const lyric = useMemo(() => {
    const activeLrc = lrc?.data.find(item => item.id === activeLyric);

    return {
      id: activeLrc?.id,
      syncedLyrics: activeLrc?.syncedLyrics,
      plainLyrics: activeLrc?.plainLyrics
    };
  }, [lrc, activeLyric]);

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <Box sx={{
        mb: 10,
        border: '1px solid #ffffff33',
        borderRadius: 3,
      }}>

        {(isLoading || isFetching) && (
          <Loading title={ytVideo.title} />
        )}

        {isError && <Error title={ytVideo.title} />}

        <Box sx={{ background: "#212121" }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", paddingTop: 2, paddingInline: 2 }}>
            <Box>
              <Typography variant='subtitle2'>Lyrics for:</Typography>
              <Typography sx={{ textTransform: "capitalize", fontSize: "2rem", fontWeight: "700" }} noWrap>{sanitizedTitle}</Typography>
            </Box>
            <IButton
              onClick={() => {
                if (!isLoading && !isFetching) {
                  refetch();
                }
              }}
            >
              <SyncIcon sx={{
                animation: (isLoading || isFetching) ? `${spin} 1s linear infinite` : 'none',
                opacity: (isLoading || isFetching) ? 0.3 : 1
              }} />
            </IButton>
          </Box>

          <TitleTabs data={titles} activeLyric={activeLyric} setActiveLyric={setActiveLyric} />
        </Box>
        <Lyrics data={lyric} videoCurrentTime={ytVideo.currentTime} />

      </Box>
    </ThemeProvider>
  )
}
