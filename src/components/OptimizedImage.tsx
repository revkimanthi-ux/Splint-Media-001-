import { useState, useEffect } from "react";
import { Monitor, Music, Speaker, Video, Sparkles } from "lucide-react";

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  category?: "it" | "music" | "audio" | "video" | "events" | "design" | "general" | string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
}

const OPTIMIZED_SPLINT_ASSETS = new Set([
  "splint_design_printing_1795987282930.jpg",
  "splint_it_workstation_1795982223206.jpg",
  "splint_live_stage_1795982222716.jpg",
  "splint_mic_interface_1795982224324.jpg",
  "splint_pro_audio_gear_1795982223983.jpg",
  "splint_studio_console_1795982222700.jpg",
  "splint_video_production_1795982223519.jpg",
]);

function isSlowConnection(): boolean {
  if (typeof navigator === "undefined") return false;
  const conn = (
    navigator as {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  return (
    conn.effectiveType === "slow-2g" ||
    conn.effectiveType === "2g" ||
    conn.effectiveType === "3g"
  );
}

function resolveAssetPath(rawSrc: string): string {
  if (rawSrc.startsWith("/src/assets/")) {
    const base =
      (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL || "./";
    return `${base.endsWith("/") ? base : base + "/"}${rawSrc.slice(1)}`;
  }
  return rawSrc;
}

export function OptimizedImage({
  src,
  alt,
  className = "",
  category = "general",
  width,
  height,
  priority = false,
  sizes = "(max-width: 640px) 480px, 960px",
}: OptimizedImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
  const [processedSrc, setProcessedSrc] = useState(() => resolveAssetPath(src));
  const [retryCount, setRetryCount] = useState(0);
  const [currentSrc, setCurrentSrc] = useState(() => resolveAssetPath(src));
  const [slowNet] = useState(() => isSlowConnection());

  useEffect(() => {
    let finalSrc = resolveAssetPath(src);

    if (finalSrc.includes("images.unsplash.com")) {
      try {
        const url = new URL(finalSrc);
        url.searchParams.set("q", slowNet ? "35" : "55");
        url.searchParams.set("auto", "format");
        if (!url.searchParams.has("w")) {
          url.searchParams.set("w", slowNet ? "480" : "800");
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
  }, [src, slowNet]);

  const assetFileName = processedSrc.split("?")[0].split("/").pop() || "";
  const hasWebpVariants = OPTIMIZED_SPLINT_ASSETS.has(assetFileName);
  const webpBase = hasWebpVariants
    ? processedSrc.replace(/\.jpg(\?.*)?$/i, "")
    : "";
  const webpSrcSet = hasWebpVariants
    ? slowNet
      ? `${webpBase}-sm.webp 480w`
      : `${webpBase}-sm.webp 480w, ${webpBase}.webp 960w`
    : undefined;

  const handleError = () => {
    if (retryCount < 2) {
      const nextRetry = retryCount + 1;
      setRetryCount(nextRetry);
      const delay = 1000 * nextRetry;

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
      label = "MUSIC, LIVE RECORDING & MEDIA";
    } else if (
      category.includes("design") ||
      category.includes("print") ||
      category.includes("web")
    ) {
      icon = <Sparkles size={22} className="text-[#FF8CA0]" />;
      label = "DESIGN, PRINTING & PUBLISHING";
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
      className={`relative overflow-hidden w-full h-full bg-[#0D131D] flex items-center justify-center ${className}`}
      style={{ width, height }}
    >
      {status === "loading" && !priority && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-br from-[#080B10] via-[#111722] to-[#172133] pointer-events-none"
        />
      )}

      {status === "error" && (
        <div className="absolute inset-0 z-10 w-full h-full">
          {renderFallback()}
        </div>
      )}

      <picture className="w-full h-full block">
        {webpSrcSet && (
          <source
            type="image/webp"
            srcSet={webpSrcSet}
            sizes={slowNet ? "480px" : sizes}
          />
        )}
        <img
          src={currentSrc}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : "low"}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover select-none transition-opacity duration-300 ease-out ${
            priority || status === "loaded" ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setStatus("loaded")}
          onError={handleError}
        />
      </picture>
    </div>
  );
}
