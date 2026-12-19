import React from 'react';
import { heroShowreel, studioReels } from '../data/videos';
import { VideoPlayerProvider, useVideoPlayer } from './VideoPlayerModal';

/**
 * Compatibility bridge forwarding legacy showreel triggers to the
 * unified VideoPlayerModal powered by src/data/videos.ts.
 */
export const useShowreel = () => {
  const { openVideo, closeVideo } = useVideoPlayer();

  const openShowreel = (chapterId?: string) => {
    if (!chapterId || chapterId === 'sr-1') {
      openVideo(heroShowreel);
      return;
    }
    if (chapterId === 'sr-2') {
      openVideo(studioReels[1] || heroShowreel);
      return;
    }
    if (chapterId === 'sr-3') {
      openVideo(studioReels[2] || heroShowreel);
      return;
    }
    if (chapterId === 'sr-4') {
      openVideo(studioReels[3] || heroShowreel);
      return;
    }
    openVideo(chapterId);
  };

  return { openShowreel, closeShowreel: closeVideo };
};

export const ShowreelProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return <VideoPlayerProvider>{children}</VideoPlayerProvider>;
};
