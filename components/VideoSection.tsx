"use client";

import { motion } from "framer-motion";

interface VideoSectionProps {
  videoSrc: string;
  posterSrc?: string;
  children?: React.ReactNode;
  overlayOpacity?: number;
}

export function VideoSection({
  videoSrc,
  posterSrc,
  children,
  overlayOpacity = 0.5,
}: VideoSectionProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
          poster={posterSrc}
        >
          <source src={videoSrc} type="video/mp4" />
          <source src={videoSrc} type="video/quicktime" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Dark Overlay */}
      <div
        className="absolute inset-0 z-10 bg-rich-black pointer-events-none"
        style={{ opacity: overlayOpacity }}
      />

      {/* Content */}
      <div className="relative z-20 w-full h-full flex flex-col items-center justify-center">
        {children}
      </div>
    </section>
  );
}
