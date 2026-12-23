import { useState } from 'react';
import { BOOK_META } from '../data/book';

interface BookCoverProps {
  onPreview: () => void;
}

export function BookCover({ onPreview }: BookCoverProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onPreview}
      aria-label="Preview Victims of the Reformation PDF"
      className="book-cover-stage group relative mx-auto block w-full max-w-[330px] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-8 sm:max-w-[360px]"
    >
      {/* Grounded contact shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 left-6 right-2 h-8 rounded-full bg-neutral-950/15 blur-xl transition-opacity duration-300 group-hover:opacity-75"
      />

      {/* 3D Book Volume */}
      <div className="book-object relative w-full">
        {/* Stacked monochrome paper fore-edge */}
        <div
          aria-hidden="true"
          className="absolute bottom-[4px] right-[-11px] top-[4px] w-[11px] border-y border-r border-neutral-300 bg-[repeating-linear-gradient(to_right,#f5f5f5_0px,#f5f5f5_1px,#e5e5e5_1px,#e5e5e5_2px)]"
          style={{ transform: 'translateZ(-6px) skewY(-2deg)' }}
        />

        {/* Back cover rim */}
        <div
          aria-hidden="true"
          className="absolute bottom-[2px] left-[2px] right-[-13px] top-[6px] bg-neutral-900"
          style={{ transform: 'translateZ(-12px)' }}
        />

        {/* Front Cover Image */}
        <div className="relative overflow-hidden border border-neutral-950 bg-neutral-950 shadow-[0_24px_48px_-16px_rgba(10,10,10,0.4)]">
          {imageFailed ? (
            <div className="flex aspect-[3/4] w-full flex-col items-center justify-center p-8 text-center text-white">
              <span className="font-serif text-3xl leading-tight">
                {BOOK_META.title}
              </span>
              <span className="mt-4 font-sans text-xs tracking-[0.18em] text-neutral-300 uppercase">
                {BOOK_META.author}
              </span>
            </div>
          ) : (
            <img
              src={BOOK_META.coverPath}
              alt={`${BOOK_META.title} book cover by ${BOOK_META.author}`}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="block h-auto w-full object-cover"
            />
          )}

          {/* Subtle spine crease highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 top-0 w-[10px] bg-gradient-to-r from-black/25 via-white/10 to-transparent"
          />
        </div>
      </div>

      {/* Subtle hover caption below book */}
      <span className="mt-6 block text-center font-sans text-xs tracking-wide text-neutral-500 transition-colors duration-150 group-hover:text-neutral-950">
        Click cover to preview
      </span>
    </button>
  );
}
