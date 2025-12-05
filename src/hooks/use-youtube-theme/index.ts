import { useState, useEffect } from 'react';

type Theme = 'light' | 'dark';

/**
 * Gets the current theme from YouTube's DOM by checking for
 * the `dark` attribute on the <html> element.
 */
function getYouTubeTheme(): Theme {
  return document.documentElement.hasAttribute('dark') ? 'dark' : 'light';
}

/**
 * A React hook that detects YouTube's current theme (light/dark)
 * and subscribes to changes in real-time.
 *
 * @returns 'light' | 'dark'
 */
export function useYouTubeTheme(): Theme {
  const [theme, setTheme] = useState<Theme>(getYouTubeTheme);

  useEffect(() => {
    // A MutationObserver watches for changes in the DOM.
    const observer = new MutationObserver(() => {
      setTheme(getYouTubeTheme());
    });

    // We tell the observer to watch the <html> element for attribute changes.
    observer.observe(document.documentElement, { attributes: true });

    // The cleanup function disconnects the observer when your component unmounts.
    return () => observer.disconnect();
  }, []);

  return theme;
}
