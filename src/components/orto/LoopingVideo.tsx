import { useEffect, useRef } from "react";

type LoopingVideoProps = {
  src: string;
  poster: string;
  className: string;
};

export function LoopingVideo({ src, poster, className }: LoopingVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.loop = true;

    const startPlayback = () => {
      void video.play().catch(() => {
        // The poster remains visible if the browser blocks autoplay.
      });
    };

    startPlayback();
    video.addEventListener("canplay", startPlayback);

    return () => {
      video.removeEventListener("canplay", startPlayback);
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={className}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
