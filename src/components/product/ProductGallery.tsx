"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { createPortal } from "react-dom";
import { useBodyLock, useFocusTrap } from "@/components/ui/Overlay";
import type { ProductImage } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Close, Zoom } from "@/components/ui/Icons";

function Lightbox({
  images,
  index,
  setIndex,
  onClose,
  productName,
}: {
  images: ProductImage[];
  index: number;
  setIndex: React.Dispatch<React.SetStateAction<number>>;
  onClose: () => void;
  productName: string;
}) {
  const [mounted, setMounted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  useBodyLock(mounted);
  useFocusTrap(panelRef, mounted, onClose);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        setIndex((current) => (current + 1) % images.length);
      }
      if (event.key === "ArrowLeft") {
        setIndex((current) => (current - 1 + images.length) % images.length);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [images.length, setIndex]);

  if (!mounted) return null;

  const current = images[Math.min(index, images.length - 1)];

  return createPortal(
    <div
      className="fixed inset-0 z-[140] flex flex-col bg-[#0d0c0a] text-paper animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={`${productName} image gallery`}
      ref={panelRef}
      tabIndex={-1}
    >
      <div className="flex items-center justify-between border-b border-paper/15 px-4 py-3 sm:px-6">
        <p className="text-[11px] uppercase tracking-[0.18em] text-paper/70">
          {index + 1} / {images.length} — {productName}
        </p>
        <button
          type="button"
          onClick={onClose}
          data-autofocus
          className="flex h-11 w-11 items-center justify-center text-paper/80 transition-colors hover:text-paper"
          aria-label="Close gallery"
        >
          <Close className="h-5 w-5" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          sizes="100vw"
          className="object-contain p-3 sm:p-8"
          priority
        />
        <button
          type="button"
          onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
          className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-paper/20 bg-ink/40 text-paper/90 transition-colors hover:bg-paper hover:text-ink sm:left-5"
          aria-label="Previous image"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setIndex((i) => (i + 1) % images.length)}
          className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-paper/20 bg-ink/40 text-paper/90 transition-colors hover:bg-paper hover:text-ink sm:right-5"
          aria-label="Next image"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="flex items-center justify-center gap-2 border-t border-paper/15 px-4 py-3">
        {images.map((entry, thumbIndex) => (
          <button
            key={`${entry.src}-${thumbIndex}`}
            type="button"
            onClick={() => setIndex(thumbIndex)}
            aria-label={`View image ${thumbIndex + 1}`}
            aria-current={thumbIndex === index}
            className={cn(
              "relative h-14 w-11 overflow-hidden border transition-opacity",
              thumbIndex === index
                ? "border-paper opacity-100"
                : "border-transparent opacity-50 hover:opacity-80",
            )}
          >
            <Image src={entry.src} alt="" fill sizes="60px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>,
    document.body,
  );
}

export function ProductGallery({
  images,
  productName,
}: {
  images: ProductImage[];
  productName: string;
}) {
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const mobileRef = useRef<HTMLDivElement>(null);
  const firstSrc = images[0]?.src;

  useEffect(() => {
    setIndex(0);
    if (mobileRef.current) mobileRef.current.scrollTo({ left: 0 });
  }, [firstSrc]);

  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(hover: none)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    setOrigin({ x, y });
  };

  const handleScroll = () => {
    const node = mobileRef.current;
    if (!node) return;
    const next = Math.round(node.scrollLeft / node.clientWidth);
    if (next !== index) setIndex(Math.min(next, images.length - 1));
  };

  return (
    <div>
      {/* Mobile: swipeable carousel */}
      <div className="lg:hidden">
        <div
          ref={mobileRef}
          onScroll={handleScroll}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
          aria-roledescription="carousel"
          aria-label={`${productName} images`}
        >
          {images.map((entry, entryIndex) => (
            <div
              key={`${entry.src}-${entryIndex}`}
              className="relative aspect-[4/5] w-full shrink-0 snap-center bg-shell"
            >
              <Image
                src={entry.src}
                alt={entry.alt}
                fill
                priority={entryIndex === 0}
                sizes="100vw"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  setIndex(entryIndex);
                  setLightboxOpen(true);
                }}
                className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center bg-paper/90 text-ink backdrop-blur-sm"
                aria-label="Open full-screen gallery"
              >
                <Zoom className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex gap-1.5" aria-hidden="true">
            {images.map((entry, entryIndex) => (
              <span
                key={`${entry.src}-dot-${entryIndex}`}
                className={cn(
                  "h-[3px] w-6 transition-colors",
                  entryIndex === index ? "bg-ink" : "bg-line-strong",
                )}
              />
            ))}
          </div>
          <span className="text-[10px] uppercase tracking-[0.18em] text-muted">
            Swipe · {index + 1}/{images.length}
          </span>
        </div>
      </div>

      {/* Desktop: thumbnails + zoomable main image */}
      <div className="hidden gap-4 lg:flex">
        <div className="flex w-[72px] shrink-0 flex-col gap-2">
          {images.map((entry, entryIndex) => (
            <button
              key={`${entry.src}-thumb-${entryIndex}`}
              type="button"
              onClick={() => setIndex(entryIndex)}
              aria-label={`View image ${entryIndex + 1}: ${entry.alt}`}
              aria-current={entryIndex === index}
              className={cn(
                "relative aspect-[4/5] overflow-hidden border bg-shell transition-colors",
                entryIndex === index
                  ? "border-ink"
                  : "border-transparent opacity-70 hover:opacity-100",
              )}
            >
              <Image src={entry.src} alt="" fill sizes="72px" className="object-cover" />
            </button>
          ))}
        </div>
        <div
          className="group relative aspect-[4/5] flex-1 cursor-zoom-in overflow-hidden bg-shell"
          onMouseEnter={() => setZoom(true)}
          onMouseLeave={() => setZoom(false)}
          onMouseMove={handleMouseMove}
          onClick={() => setLightboxOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setLightboxOpen(true);
            }
          }}
          aria-label="Open full-screen gallery"
        >
          <Image
            src={images[index]?.src ?? images[0]?.src ?? ""}
            alt={images[index]?.alt ?? productName}
            fill
            priority={index === 0}
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover transition-transform duration-300 [transition-timing-function:var(--ease-out-soft)]"
            style={{
              transform: zoom ? "scale(1.65)" : "scale(1)",
              transformOrigin: `${origin.x}% ${origin.y}%`,
            }}
          />
          <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-paper/90 text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
            <Zoom className="h-4 w-4" />
          </span>
          <span className="absolute bottom-4 left-4 bg-ink/55 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-paper backdrop-blur-sm">
            {index + 1} / {images.length}
          </span>
        </div>
      </div>

      {lightboxOpen && (
        <Lightbox
          images={images}
          index={index}
          setIndex={setIndex}
          onClose={closeLightbox}
          productName={productName}
        />
      )}
    </div>
  );
}
