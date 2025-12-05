import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { SyncedLyrics } from './synced-lyrics';
import { PlainLyrics } from './plain-lyrics';

type LyricsPropsT = {
  data: {
    id?: number
    syncedLyrics?: string | null
    plainLyrics?: string | null
  }
  videoCurrentTime: number
}

export function Lyrics({ data, videoCurrentTime }: LyricsPropsT) {
  const containerSx = {
    maxHeight: 620,
    overflow: 'auto',
    p: 3,
  };

  if (data.syncedLyrics) {
    return (
      <Box sx={containerSx}>
        <SyncedLyrics syncedLyrics={data.syncedLyrics} videoCurrentTime={videoCurrentTime} />
      </Box>
    );
  }

  if (data.plainLyrics) {
    return (
      <Box sx={containerSx}>
        <PlainLyrics plainLyrics={data.plainLyrics} />
      </Box>
    );
  }

  return (
    <Box sx={containerSx}>
      <Typography>No lyrics found for this track.</Typography>
    </Box>
  );
}
