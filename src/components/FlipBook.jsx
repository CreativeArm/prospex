import { useState, useCallback, useRef } from "react";
import HTMLFlipBook from "react-pageflip";
import { Document, Page, pdfjs } from "react-pdf";
import {
  Maximize2,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Grid,
} from "lucide-react";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

function FlipBook({ pdfUrl }) {
  const [numPages, setNumPages] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const bookRef = useRef();

  const onDocumentLoadSuccess = useCallback(({ numPages }) => {
    setNumPages(numPages);
  }, []);

  const onPage = (e) => setCurrentPage(e.data);

  return (
    <div className="w-full h-full flex flex-col bg-[#323639] rounded-xl overflow-hidden shadow-2xl">
      {/* PDF VIEWER AREA - The flex & items-center here fixes the centering */}
      <div className="flex-1 flex items-center justify-center p-6 bg-[#525659] relative overflow-hidden">
        <Document
          file={pdfUrl}
          onLoadSuccess={onDocumentLoadSuccess}
          loading={
            <div className="text-white animate-pulse font-inter text-sm">
              Loading PDF...
            </div>
          }
          className="flex justify-center" // Centers the Document object itself
        >
          {numPages && (
            <HTMLFlipBook
              width={350} // Set a base width
              height={450} // Set a base height
              size="stretch" // Allows it to fit the container while maintaining aspect ratio
              minWidth={200}
              maxWidth={800}
              minHeight={300}
              maxHeight={1000}
              onFlip={onPage}
              ref={bookRef}
              showCover={true}
              mobileScrollSupport={true}
              className="shadow-2xl mx-auto" // mx-auto for extra centering safety
            >
              {Array.from(new Array(numPages), (el, index) => (
                <div
                  key={index}
                  className="bg-white flex items-center justify-center overflow-hidden"
                >
                  <Page
                    pageNumber={index + 1}
                    width={350} // Must match the width of HTMLFlipBook for a perfect fit
                    renderAnnotationLayer={false}
                    renderTextLayer={false}
                    className="shadow-inner"
                  />
                </div>
              ))}
            </HTMLFlipBook>
          )}
        </Document>
      </div>

      {/* FOOTER CONTROLS */}
      <div className="bg-[#202124] py-3 px-6 flex items-center justify-between text-white border-t border-white/10 z-10">
        <div className="text-[10px] font-mono opacity-60">
          PAGE {currentPage + 1} OF {numPages || "--"}
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 bg-white/5 px-3 py-1.5 rounded-md border border-white/10">
            <ZoomOut
              size={14}
              className="cursor-pointer opacity-60 hover:opacity-100"
            />
            <span className="text-[10px] font-bold w-8 text-center">100%</span>
            <ZoomIn
              size={14}
              className="cursor-pointer opacity-60 hover:opacity-100"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => bookRef.current.pageFlip().flipPrev()}
            className="p-1.5 hover:bg-white/10 rounded-full transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => bookRef.current.pageFlip().flipNext()}
            className="p-1.5 hover:bg-white/10 rounded-full transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default FlipBook;
