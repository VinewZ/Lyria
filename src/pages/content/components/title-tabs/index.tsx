import { Dispatch, SetStateAction } from "react"
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

type TitleTabsPropsT = {
  data: {
    title: string
    id: number
    albumName: string
    hasSyncLyric: boolean
  }[]
  activeLyric?: number
  setActiveLyric: Dispatch<SetStateAction<number | undefined>>
}

export function TitleTabs({ data, activeLyric, setActiveLyric }: TitleTabsPropsT) {

  return (
    <Tabs
      variant="scrollable"
      scrollButtons="auto"
      aria-label="scrollable auto tabs example"
      value={activeLyric || false}
      onChange={(_, newValue) => setActiveLyric(newValue)}
    >
      {
        data.map(item => (
          <Tab
            key={item.id}
            value={item.id}
            label={item.title}
            sx={{ p: 0, paddingInline: 1, fontSize: 12 }}
          />
        ))
      }
    </Tabs>
  )
}
