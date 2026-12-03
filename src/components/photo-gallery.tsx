"use client";

import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { ScrollPhoto, ScrollScene } from "@/components/scroll-scene";

export type GalleryPhoto = {
  src: string;
  caption: string;
  alt: string;
  position?: string;
};

export function PhotoGallery({ photos }: { photos: readonly GalleryPhoto[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const backdropPressed = useRef(false);
  const selected = index === null ? null : photos[index];

  function open(photoIndex: number, button: HTMLButtonElement) {
    trigger.current = button;
    setIndex(photoIndex);
    dialog.current?.showModal();
  }

  function navigate(offset: number) {
    setIndex((current) => current === null ? null : (current + offset + photos.length) % photos.length);
  }

  return (
    <>
      <div className="gallery-grid">
        {photos.map(({ alt, caption, position, src }, photoIndex) => (
          <figure key={src} className="gallery-entry" data-reveal data-gallery-order={photoIndex % 3}>
            <ScrollScene>
              <button
                type="button"
                className="gallery-trigger"
                aria-label={`Ampliar foto: ${caption}`}
                aria-haspopup="dialog"
                onClick={(event) => open(photoIndex, event.currentTarget)}
              >
                <ScrollPhoto variant="gallery">
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes={photoIndex === 0 || photoIndex === 5
                      ? "(min-width: 1340px) 620px, (min-width: 900px) 48vw, calc(100vw - 40px)"
                      : "(min-width: 1340px) 340px, (min-width: 900px) 26vw, 48vw"}
                    style={{ objectPosition: position }}
                  />
                </ScrollPhoto>
                <span className="gallery-expand" aria-hidden="true"><Maximize2 size={16} /></span>
              </button>
            </ScrollScene>
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-labelledby="lightbox-title"
        onClose={() => {
          if (!dialog.current?.open) trigger.current?.focus({ preventScroll: true });
        }}
        onPointerDown={(event) => { backdropPressed.current = event.target === event.currentTarget; }}
        onClick={(event) => {
          if (backdropPressed.current && event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            navigate(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="lightbox-panel">
          <div className="lightbox-top">
            <h3 id="lightbox-title">Galería de habitaciones</h3>
            <button className="icon-button" type="button" aria-label="Cerrar galería" onClick={() => dialog.current?.close()}>
              <X size={21} aria-hidden="true" />
            </button>
          </div>
          <div className="lightbox-image">
            {selected && (
              <Image key={selected.src} src={selected.src} alt={selected.alt} fill sizes="(min-width: 900px) 660px, 94vw" loading="eager" />
            )}
          </div>
          <div className="lightbox-bottom">
            <button className="icon-button" type="button" aria-label="Foto anterior" onClick={() => navigate(-1)}>
              <ArrowLeft size={19} aria-hidden="true" />
            </button>
            <p role="status" className="lightbox-status">
              {selected && <><span>{selected.caption}</span><span>{(index ?? 0) + 1} / {photos.length}</span></>}
            </p>
            <button className="icon-button" type="button" aria-label="Foto siguiente" onClick={() => navigate(1)}>
              <ArrowRight size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
