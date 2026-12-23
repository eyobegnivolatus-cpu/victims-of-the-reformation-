import { useEffect, useRef, useState } from 'react';
import { BookOpen, Check, Download } from 'lucide-react';
import { BookCover } from './components/BookCover';
import { PdfReaderModal } from './components/PdfReaderModal';
import { BOOK_META, CHAPTERS } from './data/book';

export default function App() {
  const [readerOpen, setReaderOpen] = useState(false);
  const [readerPage, setReaderPage] = useState(1);
  const [downloaded, setDownloaded] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleDownload = () => {
    setDownloaded(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setDownloaded(false);
    }, 2800);
  };

  const openReaderAt = (page: number) => {
    setReaderPage(page);
    setReaderOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      {/* Top Bar — clean 3-zone editorial header */}
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-10">
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 font-serif text-lg font-medium tracking-[-0.01em] text-neutral-950 sm:text-xl"
          >
            {BOOK_META.title}
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 font-sans text-sm text-neutral-600 md:flex"
          >
            <a
              href="#contents"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-neutral-950"
            >
              Contents
            </a>
            <a
              href="#about"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-neutral-950"
            >
              About
            </a>
            <button
              type="button"
              onClick={() => openReaderAt(1)}
              className="cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-neutral-950"
            >
              Read Online
            </button>
          </nav>

          <a
            href={BOOK_META.pdfPath}
            download={BOOK_META.downloadFilename}
            onClick={handleDownload}
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap bg-neutral-950 px-4 font-sans text-xs font-medium tracking-wide text-white transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          >
            {downloaded ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </>
            )}
          </a>
        </div>
      </header>

      <main id="top">
        {/* Band 1: Hero & Immediate Download */}
        <section className="mx-auto max-w-6xl px-6 py-14 sm:py-20 lg:px-10 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Book Cover Specimen */}
            <div className="lg:col-span-5">
              <BookCover onPreview={() => openReaderAt(1)} />
            </div>

            {/* Book Headline, Summary & Actions */}
            <div className="lg:col-span-7">
              <p className="font-sans text-xs tracking-wide text-neutral-600 tabular-nums">
                <span>{BOOK_META.author}</span>
                <span aria-hidden="true" className="mx-2 text-neutral-300">
                  ·
                </span>
                <span>{BOOK_META.location}</span>
                <span aria-hidden="true" className="mx-2 text-neutral-300">
                  ·
                </span>
                <span>{BOOK_META.yearDisplay}</span>
              </p>

              <h1
                className="mt-4 max-w-xl font-serif text-[clamp(2.75rem,5vw,4.5rem)] leading-[1.03] font-medium tracking-[-0.02em] text-neutral-950"
                style={{ textWrap: 'balance' }}
              >
                {BOOK_META.title}
              </h1>

              <p className="mt-6 max-w-xl font-serif text-xl leading-[1.5] text-neutral-700 italic">
                &ldquo;{BOOK_META.titleQuote}&rdquo;
              </p>

              <p className="mt-5 max-w-lg font-sans text-[15px] leading-[1.7] text-neutral-600">
                {BOOK_META.description}
              </p>

              {/* Primary CTA Row */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={BOOK_META.pdfPath}
                  download={BOOK_META.downloadFilename}
                  onClick={handleDownload}
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap bg-neutral-950 px-7 font-sans text-sm font-medium text-white transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
                >
                  {downloaded ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Download Started</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Free PDF</span>
                    </>
                  )}
                </a>

                <button
                  type="button"
                  onClick={() => openReaderAt(1)}
                  className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap border border-neutral-950 bg-white px-6 font-sans text-sm font-medium text-neutral-950 transition-colors duration-150 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Read Online</span>
                </button>
              </div>

              {/* Clean unboxed file specification */}
              <p className="mt-5 font-sans text-xs text-neutral-500 tabular-nums">
                PDF Format
                <span aria-hidden="true" className="mx-2 text-neutral-300">
                  ·
                </span>
                {BOOK_META.pageCount} Pages
                <span aria-hidden="true" className="mx-2 text-neutral-300">
                  ·
                </span>
                {BOOK_META.fileSize}
                <span aria-hidden="true" className="mx-2 text-neutral-300">
                  ·
                </span>
                Free Edition
              </p>
            </div>
          </div>
        </section>

        {/* Band 2: Compact About & Contents Index */}
        <section
          id="contents"
          className="border-t border-neutral-200 bg-neutral-50"
        >
          <div className="mx-auto max-w-6xl px-6 py-14 sm:py-16 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              {/* About the Author & Edition Details */}
              <div id="about" className="lg:col-span-4">
                <h2 className="font-serif text-3xl font-medium tracking-[-0.01em] text-neutral-950">
                  About the Book
                </h2>
                <p className="mt-4 font-sans text-sm leading-[1.75] text-neutral-600">
                  {BOOK_META.authorNote}
                </p>

                <dl className="mt-8 border-t border-neutral-200 font-sans text-sm">
                  <div className="flex justify-between gap-4 border-b border-neutral-200 py-3">
                    <dt className="text-neutral-500">Author</dt>
                    <dd className="text-right font-medium text-neutral-950">
                      {BOOK_META.author}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-neutral-200 py-3">
                    <dt className="text-neutral-500">Tradition</dt>
                    <dd className="text-right font-medium text-neutral-950">
                      Oriental Orthodox
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-neutral-200 py-3">
                    <dt className="text-neutral-500">Length</dt>
                    <dd className="text-right font-medium text-neutral-950 tabular-nums">
                      {BOOK_META.pageCount} pages
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-neutral-200 py-3">
                    <dt className="text-neutral-500">Written</dt>
                    <dd className="text-right font-medium text-neutral-950 tabular-nums">
                      {BOOK_META.yearDisplay}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Static Table of Contents */}
              <div className="lg:col-span-8">
                <h2 className="font-serif text-3xl font-medium tracking-[-0.01em] text-neutral-950">
                  Contents
                </h2>

                <ol className="mt-5 border-t border-neutral-950">
                  {CHAPTERS.map((chapter) => (
                    <li
                      key={chapter.number}
                      className="flex items-baseline justify-between gap-4 border-b border-neutral-200 py-3.5"
                    >
                      <div className="flex min-w-0 items-baseline gap-4">
                        <span className="shrink-0 font-sans text-xs text-neutral-400 tabular-nums">
                          {chapter.number}
                        </span>
                        <div className="min-w-0">
                          <span className="block font-serif text-lg leading-snug font-medium text-neutral-950 sm:text-xl">
                            {chapter.title}
                          </span>
                          <span className="mt-0.5 block font-sans text-xs text-neutral-500">
                            {chapter.summary}
                          </span>
                        </div>
                      </div>

                      <span className="shrink-0 font-sans text-xs text-neutral-500 tabular-nums">
                        p. {String(chapter.page).padStart(2, '0')}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 font-sans text-xs text-neutral-500 sm:flex-row lg:px-10">
          <p>
            © 2026 {BOOK_META.author}
            <span aria-hidden="true" className="mx-2 text-neutral-300">
              ·
            </span>
            {BOOK_META.title}
          </p>

          <a
            href={BOOK_META.pdfPath}
            download={BOOK_META.downloadFilename}
            onClick={handleDownload}
            className="whitespace-nowrap shrink-0 font-medium text-neutral-950 underline underline-offset-4 transition-opacity duration-150 hover:opacity-70"
          >
            Download PDF ({BOOK_META.fileSize})
          </a>
        </div>
      </footer>

      <PdfReaderModal
        isOpen={readerOpen}
        page={readerPage}
        onPageChange={setReaderPage}
        onClose={() => setReaderOpen(false)}
        onDownload={handleDownload}
      />
    </div>
  );
}
