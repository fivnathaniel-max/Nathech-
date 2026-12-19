import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Loader2, Play, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ALL_VIDEOS, heroShowreel, type VideoEntry } from '../data/videos';
import { SafeImage } from './SafeImage';

export type ParsedVideoSource =
  | { kind: 'youtube'; embedUrl: string }
  | { kind: 'vimeo'; embedUrl: string }
  | { kind: 'direct'; src: string };

/**
 * Automatically detects direct HTML5 video files (.mp4, .webm, .ogg, .mov)
 * versus YouTube or Vimeo links and returns the appropriate render strategy.
 */
export function parseVideoSource(rawUrl: string): ParsedVideoSource {
  const url = rawUrl.trim();

  // YouTube formats: watch?v=, youtu.be/, embed/, shorts/
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch && ytMatch[1]) {
    const id = ytMatch[1];
    return {
      kind: 'youtube',
      embedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`,
    };
  }

  // Vimeo formats: vimeo.com/123456, player.vimeo.com/video/123456
  const vimeoMatch = url.match(/(?:player\.)?vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    return {
      kind: 'vimeo',
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&title=0&byline=0&portrait=0`,
    };
  }

  // Direct MP4 / WebM / OGG / MOV stream
  return { kind: 'direct', src: url };
}

interface InlineVideoPlayerProps {
  video: VideoEntry;
  autoPlay?: boolean;
  className?: string;
}

/**
 * Reusable smart inline video player supporting direct MP4/WebM streams
 * and YouTube/Vimeo responsive iframes with gold loading states.
 */
export const InlineVideoPlayer: React.FC<InlineVideoPlayerProps> = ({
  video,
  autoPlay = false,
  className = '',
}) => {
  const [hasStarted, setHasStarted] = useState(autoPlay);
  const [isLoading, setIsLoading] = useState(autoPlay);
  const [loadError, setLoadError] = useState(false);
  const [mutedFallback, setMutedFallback] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  const source = parseVideoSource(video.url);

  useEffect(() => {
    setHasStarted(autoPlay);
    setIsLoading(autoPlay);
    setLoadError(false);
    setMutedFallback(false);
  }, [video.id, video.url, autoPlay]);

  useEffect(() => {
    if (!hasStarted || source.kind !== 'direct') return;
    const el = videoRef.current;
    if (!el) return;

    const attemptPlay = el.play();
    if (attemptPlay && typeof attemptPlay.catch === 'function') {
      attemptPlay.catch(() => {
        el.muted = true;
        setMutedFallback(true);
        el.play().catch(() => {
          setIsLoading(false);
        });
      });
    }
  }, [hasStarted, source.kind, video.url]);

  if (!hasStarted) {
    return (
      <div
        className={`relative aspect-video w-full overflow-hidden rounded-xl bg-black border border-[#D4AF37]/25 hover:border-[#F5C542]/60 transition-colors group ${className}`}
      >
        <SafeImage
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          fallbackTitle={video.title}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15" />
        <button
          type="button"
          onClick={() => {
            setIsLoading(true);
            setHasStarted(true);
          }}
          aria-label={`Play ${video.title}`}
          className="absolute inset-0 flex items-center justify-center cursor-pointer"
        >
          <span className="w-16 h-16 rounded-full bg-[#F5C542] text-[#0A0A0A] flex items-center justify-center shadow-[0_0_28px_rgba(245,197,66,0.45)] group-hover:scale-110 transition-transform">
            <Play className="w-6 h-6 fill-current ml-0.5" />
          </span>
        </button>
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs pointer-events-none">
          <span className="text-[#D4AF37] font-semibold truncate">{video.category}</span>
          <span className="text-white/85 tabular-nums shrink-0">{video.duration}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-video w-full overflow-hidden rounded-xl bg-black border border-[#D4AF37]/30 ${className}`}
    >
      {isLoading && !loadError && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#0A0A0A]/80 gap-3 pointer-events-none">
          <Loader2 className="w-8 h-8 text-[#F5C542] animate-spin" />
          <span className="text-xs tracking-wider uppercase text-[#D4AF37]">
            Loading Video Stream...
          </span>
        </div>
      )}

      {loadError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#14120E] p-6 text-center gap-3">
          <p className="font-serif text-lg text-white">Video preview unavailable</p>
          <p className="text-xs text-gray-400 max-w-sm">
            Swap this entry’s URL in <span className="text-[#D4AF37]">src/data/videos.ts</span> with your hosted MP4, Vimeo, or YouTube link.
          </p>
          <button
            type="button"
            onClick={() => {
              setLoadError(false);
              setIsLoading(true);
            }}
            className="mt-2 px-4 py-2 rounded-lg bg-[#F5C542] text-[#0A0A0A] text-xs font-bold hover:bg-[#EAB308] transition-colors cursor-pointer"
          >
            Retry Playback
          </button>
        </div>
      ) : source.kind === 'direct' ? (
        <>
          <video
            ref={videoRef}
            key={source.src}
            src={source.src}
            poster={video.thumbnail}
            controls
            playsInline
            autoPlay
            muted={mutedFallback}
            preload="auto"
            onLoadedData={() => setIsLoading(false)}
            onCanPlay={() => setIsLoading(false)}
            onCanPlayThrough={() => setIsLoading(false)}
            onPlaying={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false);
              setLoadError(true);
            }}
            className="w-full h-full object-contain bg-black"
          />
          {mutedFallback && (
            <button
              type="button"
              onClick={() => {
                const el = videoRef.current;
                if (el) {
                  el.muted = false;
                  el.play().catch(() => {});
                }
                setMutedFallback(false);
              }}
              className="absolute top-3 left-3 z-20 px-3 py-1.5 rounded-md bg-black/75 border border-[#F5C542]/60 text-[#F5C542] text-xs font-semibold hover:bg-[#F5C542] hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              Tap to Unmute
            </button>
          )}
        </>
      ) : (
        <iframe
          key={source.embedUrl}
          src={source.embedUrl}
          title={video.title}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          onLoad={() => setIsLoading(false)}
          className="w-full h-full border-0"
        />
      )}
    </div>
  );
};

interface VideoPlayerContextValue {
  activeVideo: VideoEntry | null;
  openVideo: (videoOrId?: VideoEntry | string) => void;
  closeVideo: () => void;
}

const VideoPlayerContext = createContext<VideoPlayerContextValue>({
  activeVideo: null,
  openVideo: () => {},
  closeVideo: () => {},
});

export const useVideoPlayer = () => useContext(VideoPlayerContext);

export const VideoPlayerProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [activeVideo, setActiveVideo] = useState<VideoEntry | null>(null);

  const openVideo = useCallback((videoOrId?: VideoEntry | string) => {
    if (!videoOrId) {
      setActiveVideo(heroShowreel);
      return;
    }
    if (typeof videoOrId === 'string') {
      const found = ALL_VIDEOS.find((v) => v.id === videoOrId);
      setActiveVideo(found || heroShowreel);
      return;
    }
    setActiveVideo(videoOrId);
  }, []);

  const closeVideo = useCallback(() => {
    setActiveVideo(null);
  }, []);

  return (
    <VideoPlayerContext.Provider value={{ activeVideo, openVideo, closeVideo }}>
      {children}
      <VideoPlayerModal video={activeVideo} onClose={closeVideo} />
    </VideoPlayerContext.Provider>
  );
};

interface VideoPlayerModalProps {
  video: VideoEntry | null;
  onClose: () => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  video,
  onClose,
}) => {
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/92 backdrop-blur-md p-4 md:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-2xl bg-[#100E0A] border border-[#D4AF37]/35 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(212,175,55,0.12)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#D4AF37]/15 bg-[#0C0B09]">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37] whitespace-nowrap shrink-0">
                  {video.category}
                </span>
                <span className="text-white/25" aria-hidden="true">
                  ·
                </span>
                <h2 className="font-serif text-base sm:text-lg text-white truncate">
                  {video.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="p-2 rounded-full text-white/70 hover:text-[#F5C542] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Smart Video Player */}
            <div className="p-3 sm:p-4 bg-[#0A0A0A]">
              <InlineVideoPlayer video={video} autoPlay className="border-0 rounded-lg" />
            </div>

            {/* Footer Meta */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 border-t border-white/10 bg-[#0C0B09]">
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                {video.subtitle || 'NathechStudio 4K Cinema Preview'}{' '}
                <span className="text-gray-500 tabular-nums">· {video.duration}</span>
              </p>
              <Link
                to="/audit"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#F5C542] hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Commission Similar Video <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
