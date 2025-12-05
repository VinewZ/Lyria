import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export function PlainLyrics({ plainLyrics }: { plainLyrics: string }) {
  const lyrics = plainLyrics.split(`\n`);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Typography variant="subtitle2" color="text.secondary">
        No sync lyrics found, showing plain text.
      </Typography>
      {lyrics.map((line, index) => (
        <Typography key={index} sx={{fontSize: 16}}>{line}</Typography>
      ))}
    </Box>
  );
}
