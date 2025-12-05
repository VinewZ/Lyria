import { useEffect, useState, useRef } from "react";

const getVideoId = () => new URLSearchParams(window.location.search).get("v");

const getVideoTitle = () =>
  document.querySelector("h1.ytd-video-primary-info-renderer yt-formatted-string")?.textContent?.trim() ??
  document.querySelector("#title h1.ytd-watch-metadata yt-formatted-string")?.textContent?.trim() ??
  "";

const getChannelName = () =>
  document.querySelector("#owner-name a")?.textContent?.trim() ??
  document.querySelector("ytd-channel-name a")?.textContent?.trim() ??
  "";

const getVideoElement = () => document.querySelector<HTMLVideoElement>("#movie_player video");

export function useYouTubeVideo() {
  const [info, setInfo] = useState({
    videoId: getVideoId(),
    title: getVideoTitle(),
    channel: getChannelName(),
    currentTime: 0,
    duration: 0,
    videoElement: getVideoElement(),
  });

  const lastVideoIdRef = useRef(info.videoId);
  const lastTitleRef = useRef(info.title);

  useEffect(() => {
    lastTitleRef.current = info.title;
  }, [info.title]);

  useEffect(() => {
    const updateVideoDetails = () => {
      setInfo((prev) => ({
        ...prev,
        videoId: getVideoId(),
        title: getVideoTitle(),
        channel: getChannelName(),
        videoElement: getVideoElement(),
      }));
    };

    const observer = new MutationObserver(() => {
      const currentVideoId = getVideoId();
      if (currentVideoId && currentVideoId !== lastVideoIdRef.current) {
        const pollForDOMUpdate = setInterval(() => {
          const currentTitle = getVideoTitle();
          if (currentTitle && currentTitle !== lastTitleRef.current) {
            clearInterval(pollForDOMUpdate);
            lastVideoIdRef.current = currentVideoId;
            updateVideoDetails();
          }
        }, 150);

        setTimeout(() => clearInterval(pollForDOMUpdate), 3000);
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });

    updateVideoDetails();

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = info.videoElement;
    if (!video) return;

    const onTimeUpdate = () => {
      setInfo((prev) => ({
        ...prev,
        currentTime: video.currentTime,
        duration: video.duration,
      }));
    };
    
    const onLoadedMetadata = () => {
        setInfo((prev) => ({
            ...prev,
            duration: video.duration,
        }));
    };

    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("loadedmetadata", onLoadedMetadata);

    return () => {
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
    };
  }, [info.videoElement]);

  return info;
}
