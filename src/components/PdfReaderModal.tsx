import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { BOOK_META, CHAPTERS } from '../data/book';

interface PdfReaderModalProps {
  isOpen: boolean;
  page: number;
  onPageChange: (page: number) => void;
  onClose: () => void;
  onDownload: () => void;
}

export function PdfReaderModal({
  isOpen,
  page,
  onPageChange,
  onClose,
  onDownload,
}: PdfReaderModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const pdfUrl = `${BOOK_META.pdfPath}#page=${page}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Preview of ${BOOK_META.title}`}
      className="fixed inset-0 z-50 flex flex-col bg-neutral-950/90 p-3 sm:p-6"
    >
      <div className="mx-auto flex h-full w-full max-w-6xl flex-col border border-neutral-800 bg-white">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="truncate font-serif text-lg font-medium text-neutral-950">
              {BOOK_META.title}
            </span>
            <span aria-hidden="true" className="hidden text-neutral-300 sm:inline">
              ·
            </span>
            <span className="hidden font-sans text-xs text-neutral-600 tabular-nums sm:inline">
              Page {page} of {BOOK_META.pageCount}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <label htmlFor="chapter-jump" className="sr-only">
              Jump to section
            </label>
            <select
              id="chapter-jump"
              value={page}
              onChange={(event) => onPageChange(Number(event.target.value))}
              className="hidden h-9 border border-neutral-300 bg-white px-3 font-sans text-xs text-neutral-950 focus:border-neutral-950 focus:outline-none md:block"
            >
              <option value={1}>Cover / Title (p. 1)</option>
              {CHAPTERS.map((chapter) => (
                <option key={chapter.number} value={chapter.page}>
                  {chapter.number}. {chapter.title} (p. {chapter.page})
                </option>
              ))}
            </select>

            <a
              href={BOOK_META.pdfPath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap shrink-0 border border-neutral-300 px-3 font-sans text-xs font-medium text-neutral-950 transition-colors duration-150 hover:border-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Open Tab</span>
            </a>

            <a
              href={BOOK_META.pdfPath}
              download={BOOK_META.downloadFilename}
              onClick={onDownload}
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap shrink-0 bg-neutral-950 px-3.5 font-sans text-xs font-medium text-white transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-neutral-300 text-neutral-950 transition-colors duration-150 hover:border-neutral-950 hover:bg-neutral-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="relative flex-1 bg-neutral-100">
          <iframe
            key={pdfUrl}
            src={pdfUrl}
            title={`${BOOK_META.title} — Page ${page}`}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
