import { useState, useEffect } from "react";
import { Loader2, Monitor, Music, Speaker, Video, Sparkles } from "lucide-react";

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  category?: "it" | "music" | "audio" | "video" | "events" | "general" | string;
  width?: number;
  height?: number;
}

export function OptimizedImage({
  src,
  alt,
  className = "",
  category = "general",
  width,
  height,
}: OptimizedImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
  const [processedSrc, setProcessedSrc] = useState(src);
  const [retryCount, setRetryCount] = useState(0);
  const [currentSrc, setCurrentSrc] = useState(src);

  useEffect(() => {
    let finalSrc = src;
    if (finalSrc.startsWith("/src/assets/")) {
      const base = (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL || "./";
      finalSrc = `${base.endsWith("/") ? base : base + "/"}${finalSrc.slice(1)}`;
    }
    if (finalSrc.includes("images.unsplash.com")) {
      try {
        const url = new URL(finalSrc);
        url.searchParams.set("q", "50");
        url.searchParams.set("auto", "format");
        if (!url.searchParams.has("w")) {
          url.searchParams.set("w", "600");
        }
        finalSrc = url.toString();
      } catch {
        // Keep original URL on parse failure
      }
    }

    setProcessedSrc(finalSrc);
    setCurrentSrc(finalSrc);
    setRetryCount(0);
    setStatus("loading");
  }, [src]);

  const handleError = () => {
    if (retryCount < 3) {
      const nextRetry = retryCount + 1;
      setRetryCount(nextRetry);
      const delay = 800 * nextRetry;

      setTimeout(() => {
        const separator = processedSrc.includes("?") ? "&" : "?";
        setCurrentSrc(`${processedSrc}${separator}retry=${nextRetry}`);
      }, delay);
    } else {
      setStatus("error");
    }
  };

  const renderFallback = () => {
    let icon = <Sparkles size={22} className="text-[#39A1FF]" />;
    let label = "SPLINT MEDIA";

    if (category.includes("it") || category.includes("computer")) {
      icon = <Monitor size={22} className="text-[#39A1FF]" />;
      label = "COMPUTER & IT SOLUTIONS";
    } else if (category.includes("music") || category.includes("recording")) {
      icon = <Music size={22} className="text-[#39A1FF]" />;
      label = "MUSIC RECORDING & PRODUCTION";
    } else if (category.includes("audio") || category.includes("sound")) {
      icon = <Speaker size={22} className="text-[#39A1FF]" />;
      label = "SOUND SYSTEMS & PRO AUDIO";
    } else if (category.includes("video") || category.includes("live")) {
      icon = <Video size={22} className="text-[#39A1FF]" />;
      label = "LIVE RECORDING & MEDIA";
    }

    return (
      <div className="w-full h-full bg-gradient-to-br from-[#080B10] to-[#111722] flex flex-col items-center justify-center p-6 text-center border border-[#168BFF]/25 relative">
        <div className="w-12 h-12 rounded-full bg-[#168BFF]/15 flex items-center justify-center mb-3 border border-[#168BFF]/40">
          {icon}
        </div>
        <span className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-[#39A1FF]">
          {label}
        </span>
        <span className="text-[9px] text-white/50 mt-1 uppercase tracking-wider max-w-[85%] line-clamp-1">
          {alt}
        </span>
      </div>
    );
  };

  return (
    <div
      className={`relative overflow-hidden w-full h-full bg-[#111722] flex items-center justify-center ${className}`}
      style={{ width, height }}
    >
      {status === "loading" && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-gradient-to-r from-[#080B10] via-[#111722] to-[#080B10] animate-pulse text-white/40">
          <Loader2 size={24} className="animate-spin text-[#39A1FF] mb-2" />
          <span className="text-[10px] uppercase tracking-widest font-bold text-[#39A1FF]/80">
            {retryCount > 0 ? `Retrying (${retryCount}/3)...` : "Loading Visual..."}
          </span>
        </div>
      )}

      {status === "error" && (
        <div className="absolute inset-0 z-10 w-full h-full">
          {renderFallback()}
        </div>
      )}

      <img
        src={currentSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover select-none transition-all duration-700 ease-out ${
          status === "loaded"
            ? "opacity-100 scale-100 filter-none"
            : "opacity-0 scale-105 filter blur-sm"
        }`}
        onLoad={() => setStatus("loaded")}
        onError={handleError}
      />
    </div>
  );
}
