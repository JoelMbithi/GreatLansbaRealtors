"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const GALLERY_IMAGES = [
  // DSC photo series
  "DSC_0359@50139122.jpg.webp",
  "DSC_0371@100009256.jpg.webp",
  "DSC_0375@103703340.jpg.webp",
  "DSC_0380@127714886.jpg.webp",
  "DSC_0388@135103054.jpg.webp",
  "DSC_0389@136026575.jpg.webp",
  "DSC_0390@156344037.jpg.webp",
  "DSC_0393@159114600.jpg.webp",
  "DSC_0398@163732205.jpg.webp",
  "DSC_0399@164655726.jpg.webp",
  "DSC_0401@787108880.jpg.webp",
  "DSC_0403@788955922.jpg.webp",
  "DSC_0408@793573527.jpg (1).webp",
  "DSC_0408@793573527.jpg.webp",
  "DSC_0412@816661552.jpg.webp",
  "DSC_0417@821279157.jpg.webp",
  "DSC_0421@844367182.jpg (1).webp",
  "DSC_0421@844367182.jpg.webp",
  "DSC_0427@849908308.jpg.webp",
  "gl1.webp",
  "gl2.webp",

  "gl4.webp",
  "gl5.webp",

  "gl7.webp",

  "DSC_0429@851755350.jpg.webp",

  // Team member photo
  "nimrod-wanyama-property-manager.webp",

  // WhatsApp photos
  "WhatsApp Image 2026-11-07 at 1.29.36 AM (1).webp",
  "WhatsApp Image 2026-11-07 at 1.29.36 AM.webp",
  "WhatsApp Image 2026-11-07 at 2.24.38 AM (1).webp",
  "WhatsApp Image 2026-11-07 at 2.24.38 AM.webp",
  "WhatsApp Image 2026-11-07 at 2.24.39 AM.webp",
  "WhatsApp Image 2026-11-07 at 2.24.40 AM.webp",
  "WhatsApp Image 2026-11-07 at 2.24.41 AM (1).webp",
  "WhatsApp Image 2026-11-07 at 2.24.41 AM.webp",
  "WhatsApp Image 2026-11-07 at 2.24.42 AM (1).webp",
  "WhatsApp Image 2026-11-07 at 2.24.42 AM (2).webp",
  "WhatsApp Image 2026-11-07 at 2.24.42 AM (3).webp",
  "WhatsApp Image 2026-11-07 at 2.24.42 AM.webp",
];

const imageSrc = (filename: string) =>
  `/images/gallery/${encodeURIComponent(filename)}`;

/* ---------------------------------------------------------
   Group helpers — keep photos from the same shoot apart
--------------------------------------------------------- */
const groupOf = (filename: string) =>
  filename.startsWith("DSC_")
    ? "dsc"
    : filename.startsWith("WhatsApp")
      ? "whatsapp"
      : "other";

function shuffle<T>(input: readonly T[]): T[] {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* Interleave groups round-robin so same-source photos don't clump */
function mixGroups(groups: string[][]): string[] {
  const shuffled = groups.map((g) => shuffle(g));
  const result: string[] = [];
  let remaining = shuffled.reduce((n, g) => n + g.length, 0);
  let cursor = 0;

  while (remaining > 0) {
    const group = shuffled[cursor % shuffled.length];
    if (group.length > 0) {
      result.push(group.shift()!);
      remaining--;
    }
    cursor++;
  }
  return result;
}

/* Final safety pass — swap out any adjacent same-group neighbours */
function breakAdjacentDuplicates(list: string[]): string[] {
  const out = [...list];
  for (let i = 1; i < out.length; i++) {
    if (groupOf(out[i]) === groupOf(out[i - 1])) {
      for (let j = i + 1; j < out.length; j++) {
        if (groupOf(out[j]) !== groupOf(out[i - 1])) {
          [out[i], out[j]] = [out[j], out[i]];
          break;
        }
      }
    }
  }
  return out;
}

/* ---------------------------------------------------------
   Single gallery tile
--------------------------------------------------------- */
function GalleryItem({
  filename,
  index,
  onOpen,
  onFail,
}: {
  filename: string;
  index: number;
  onOpen: (index: number) => void;
  onFail: (filename: string) => void;
}) {
  const itemRef = useRef<HTMLButtonElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [ratio, setRatio] = useState<number | null>(null);
  const [shown, setShown] = useState(
    typeof IntersectionObserver === "undefined",
  );

  // Reveal when scrolled into view
  useEffect(() => {
    const el = itemRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  // Handle images that were already cached before onLoad attached
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setRatio(img.naturalWidth / img.naturalHeight);
    }
  }, []);

  return (
    <button
      type="button"
      ref={itemRef}
      className={`gallery-item${shown ? " visible" : ""}${
        ratio ? " is-loaded" : ""
      }`}
      style={{
        aspectRatio: ratio ? `${ratio}` : "4 / 3",
        animationDelay: `${(index % 6) * 70}ms`,
      }}
      onClick={() => onOpen(index)}
      aria-label={`Open photo ${index + 1}`}
    >
      <img
        ref={imgRef}
        src={imageSrc(filename)}
        alt={`Great Lansba team photograph ${index + 1}`}
        loading="lazy"
        decoding="async"
        onLoad={(e) => {
          const img = e.currentTarget;
          setRatio(img.naturalWidth / img.naturalHeight);
        }}
        onError={() => onFail(filename)}
      />
      <span className="gallery-item-overlay" aria-hidden="true">
        <span className="gallery-item-icon">+</span>
      </span>
    </button>
  );
}

/* ---------------------------------------------------------
   Page
--------------------------------------------------------- */
export default function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<"next" | "prev" | "">("");
  const [failedFiles, setFailedFiles] = useState<Set<string>>(new Set());
  const touchStartX = useRef<number | null>(null);

  // Mix once on mount so photos from the same shoot aren't neighbours
  const [mixedImages] = useState(() => {
    const dsc = GALLERY_IMAGES.filter((f) => groupOf(f) === "dsc");
    const whatsapp = GALLERY_IMAGES.filter((f) => groupOf(f) === "whatsapp");
    const other = GALLERY_IMAGES.filter((f) => groupOf(f) === "other");
    return breakAdjacentDuplicates(mixGroups([dsc, whatsapp, other]));
  });

  const visibleFiles = mixedImages.filter((f) => !failedFiles.has(f));
  const total = visibleFiles.length;

  const handleFail = useCallback((filename: string) => {
    console.error("Failed to load:", imageSrc(filename));
    setFailedFiles((prev) => new Set(prev).add(filename));
  }, []);

  const openLightbox = useCallback((index: number) => {
    setDirection("");
    setActiveIndex(index);
  }, []);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const go = useCallback(
    (step: 1 | -1) => {
      if (total === 0) return;
      setDirection(step === 1 ? "next" : "prev");
      setActiveIndex((prev) =>
        prev === null ? null : (prev + step + total) % total,
      );
    },
    [total],
  );

  // Lock body scroll while lightbox is open
  useEffect(() => {
    document.body.style.overflow = activeIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  // Keyboard controls
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, go, closeLightbox]);

  // Preload the neighbouring photos so next/prev feels instant
  useEffect(() => {
    if (activeIndex === null || total === 0) return;
    [1, -1].forEach((step) => {
      const img = new Image();
      img.src = imageSrc(visibleFiles[(activeIndex + step + total) % total]);
    });
  }, [activeIndex, total, visibleFiles]);

  // Swipe support
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 50) go(diff < 0 ? 1 : -1);
  };

  return (
    <>
      <header className="gallery-header">
        <Link href="/" className="back-home-btn">
          ← Back to Home
        </Link>
        <h1>Our Gallery</h1>
        <p>
          Moments, memories and experiences with the Great Lansba Realtors team.
        </p>
      </header>

      <main className="gallery-container">
        <div className="gallery-grid">
          {visibleFiles.map((filename, index) => (
            <GalleryItem
              key={filename}
              filename={filename}
              index={index}
              onOpen={openLightbox}
              onFail={handleFail}
            />
          ))}
        </div>
      </main>

      <div
        className={`lightbox${activeIndex !== null ? " active" : ""}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        role="dialog"
        aria-modal="true"
        aria-label="Photo viewer"
      >
        <button
          type="button"
          className="close-lightbox"
          onClick={closeLightbox}
          aria-label="Close"
        >
          ×
        </button>

        <button
          type="button"
          className="lightbox-arrow lightbox-prev"
          onClick={(e) => {
            e.stopPropagation();
            go(-1);
          }}
          aria-label="Previous photo"
        >
          ❮
        </button>

        {activeIndex !== null && visibleFiles[activeIndex] && (
          <img
            key={visibleFiles[activeIndex]}
            className={`lightbox-image ${direction}`}
            src={imageSrc(visibleFiles[activeIndex])}
            alt={`Great Lansba team photograph ${activeIndex + 1}`}
            draggable={false}
          />
        )}

        <button
          type="button"
          className="lightbox-arrow lightbox-next"
          onClick={(e) => {
            e.stopPropagation();
            go(1);
          }}
          aria-label="Next photo"
        >
          ❯
        </button>

        {activeIndex !== null && (
          <div className="lightbox-counter">
            {activeIndex + 1} / {total}
          </div>
        )}
      </div>
    </>
  );
}
