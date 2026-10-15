'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function CollectorStoryVisual({
  src,
  alt,
  href,
  artTitle,
}: {
  src: string;
  alt: string;
  href?: string;
  artTitle?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onBackdropClick = (event: MouseEvent) => {
      if (event.target === dialog) close();
    };

    dialog.addEventListener('click', onBackdropClick);
    return () => dialog.removeEventListener('click', onBackdropClick);
  }, []);

  return (
    <div className="ledger-visual">
      <button type="button" className="ledger-visual-btn" onClick={open} aria-label={`View full photo — ${alt}`}>
        <Image
          className="ledger-visual-img"
          src={src}
          alt={alt}
          width={900}
          height={1200}
          sizes="(max-width: 860px) 92vw, 38vw"
        />
        <span className="ledger-visual-hint" aria-hidden="true">
          View full photo
        </span>
      </button>

      <dialog ref={dialogRef} className="collector-lightbox" aria-label={alt}>
        <div className="collector-lightbox-inner">
          <button type="button" className="collector-lightbox-close" onClick={close} aria-label="Close">
            Close
          </button>
          <Image
            className="collector-lightbox-img"
            src={src}
            alt={alt}
            width={1400}
            height={1800}
            sizes="96vw"
            priority
          />
          {href && artTitle && (
            <Link className="link collector-lightbox-link" href={href} onClick={close}>
              View {artTitle}
            </Link>
          )}
        </div>
      </dialog>
    </div>
  );
}
