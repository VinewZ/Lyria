import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Main } from '.';

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import "./style.css"
import { useMemo } from 'react';

const queryClient = new QueryClient()

function attachExtension() {
  const ytSecondaryContainer = document.querySelector("#secondary")

  if (!ytSecondaryContainer) return

  if (document.querySelector("#__extension_root")) return // avoid duplicates

  console.debug("Yt-lyrics: attaching extension")

  const extensionRoot = document.createElement("div")
  extensionRoot.id = "__extension_root"

  ytSecondaryContainer.prepend(extensionRoot)

  const root = createRoot(extensionRoot)

  root.render(
    <QueryClientProvider client={queryClient}>
      <Main />
    </QueryClientProvider>
  )
}

const observer = new MutationObserver(() => {
  attachExtension()
})

// Watch for youtube content updates
observer.observe(document.body, {
  childList: true,
  subtree: true
})

// Initial run
attachExtension()
