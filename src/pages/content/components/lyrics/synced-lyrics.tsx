import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useEffect, useMemo, useRef } from "react";

type TimedLine = { time: number; text: string };

function parseInlineLrc(lrc: string): TimedLine[] {
  const regex = /\[(\d+):(\d+\.\d+)\](.*?)(?=\[\d+:\d+\.\d+\]|$)/gs;
  const lines: TimedLine[] = [];
  let match;

  while ((match = regex.exec(lrc)) !== null) {
    const minutes = parseInt(match[1], 10);
    const seconds = parseFloat(match[2]);
    const time = minutes * 60 + seconds;
    const text = match[3].trim();
    if (text) {
      lines.push({ time, text });
    }
  }
  return lines;
}

export function SyncedLyrics({ syncedLyrics, videoCurrentTime }: { syncedLyrics: string; videoCurrentTime: number }) {
  const timedLyrics = useMemo(() => parseInlineLrc(syncedLyrics), [syncedLyrics]);
  const activeLyricRef = useRef<HTMLParagraphElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeLine = useMemo(() => {
    let active: TimedLine | null = null;
    for (const line of timedLyrics) {
      if (line.time <= videoCurrentTime) {
        active = line;
      } else {
        break;
      }
    }
    return active;
  }, [timedLyrics, videoCurrentTime]);

  useEffect(() => {
    if (activeLyricRef.current && containerRef.current) {
      const container = containerRef.current;
      const activeElement = activeLyricRef.current;

      const scrollTop =
        activeElement.offsetTop -
        container.offsetTop -
        (container.clientHeight / 2) +
        (activeElement.clientHeight / 2);

      container.scrollTo({
        top: scrollTop,
        behavior: 'smooth',
      });
    }
  }, [activeLine]);

  return (
    <Box
      ref={containerRef}
      sx={{
        maxHeight: '55vh',
        overflow: 'auto',
        p: 3,
        // Hide scrollbar for a cleaner look, but still allow scrolling
        '&::-webkit-scrollbar': {
          display: 'none'
        },
        scrollbarWidth: 'none', // For Firefox
        '-ms-overflow-style': 'none', // For Internet Explorer + Edge
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'center' }}>
        {timedLyrics.map((line, index) => (
          <Typography
            key={index}
            ref={line === activeLine ? activeLyricRef : null}
            sx={{
              opacity: line === activeLine ? 1 : 0.4,
              fontSize: 16,
              fontWeight: line === activeLine ? 'bold' : 'normal',
              transition: 'all 0.3s',
              transform: line === activeLine ? 'scale(1.05)' : 'scale(1)',
              transformOrigin: 'center',
            }}
          >
            {line.text}
          </Typography>
        ))}
      </Box>
    </Box>
  );
}


