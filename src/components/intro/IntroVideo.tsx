"use client";

import type { RefObject } from "react";

interface IntroVideoProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  src: string;
  muted: boolean;
  onEnded: () => void;
  onError: () => void;
}

export function IntroVideo({
  videoRef,
  src,
  muted,
  onEnded,
  onError,
}: IntroVideoProps) {
  return (
    <div className="relative aspect-[1916/1078] w-full max-h-[100dvh] max-w-[calc(100dvh*1916/1078)] overflow-hidden bg-black">
      <video
        ref={videoRef}
        src={src}
        muted={muted}
        playsInline
        controls={false}
        disablePictureInPicture
        disableRemotePlayback
        controlsList="nodownload noplaybackrate nofullscreen noremoteplayback"
        tabIndex={-1}
        preload="metadata"
        onEnded={onEnded}
        onError={onError}
        aria-label="MAYA cinematic M intro animation"
        className="intro-video-clean pointer-events-none block h-full w-full select-none bg-black object-contain [clip-path:inset(7.5%_0_14.5%_0)]"
      />
    </div>
  );
}
