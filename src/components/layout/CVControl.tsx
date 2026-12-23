"use client";

import { useLayoutEffect, useRef, useState } from "react";

export default function CVControl() {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog || !isOpen) return;
    const trigger = document.activeElement;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      if (trigger instanceof HTMLElement)
        trigger.focus({ preventScroll: true });
    };
  }, [isOpen]);
  return (
    <>
      <button
        className="px-5 py-3 border border-gray-600 text-gray-100 text-sm sm:text-base rounded-lg hover:border-gray-500 transition-colors cursor-pointer"
        aria-haspopup="dialog"
        onClick={(event) => {
          event.currentTarget.focus();
          setIsOpen(true);
        }}
      >
        View CV (PDF)
      </button>
      {isOpen && (
        <dialog
          ref={ref}
          aria-labelledby="cv-modal-title"
          className="m-auto w-[calc(100%-2rem)] max-w-4xl max-h-[calc(100dvh-1rem)] overflow-hidden rounded-2xl bg-transparent backdrop:bg-black/70 backdrop:backdrop-blur-sm animate-fade-in"
          onCancel={(event) => {
            event.preventDefault();
            setIsOpen(false);
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
          onKeyDown={(event) => {
            if (event.key !== "Tab") return;
            const controls = event.currentTarget.querySelectorAll<HTMLElement>(
              "button, a[href], iframe",
            );
            const first = controls[0],
              last = controls[controls.length - 1];
            if (event.target === (event.shiftKey ? first : last)) {
              event.preventDefault();
              (event.shiftKey ? last : first).focus();
            }
          }}
        >
          <div className="bg-[#1a1a1a] border border-gray-700 rounded-2xl p-3 sm:p-6 h-[min(90dvh,850px)] flex flex-col overflow-hidden">
            <div className="flex shrink-0 items-center justify-between gap-4 mb-2 sm:mb-4">
              <h2
                id="cv-modal-title"
                className="text-xl sm:text-2xl font-bold text-gray-100"
              >
                Curriculum Vitae
              </h2>
              <button
                type="button"
                autoFocus
                aria-label="Close CV preview"
                onClick={() => setIsOpen(false)}
                className="p-2.5 text-gray-400 hover:text-gray-100 transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>
            <iframe
              title="CV PDF preview"
              src="/ragib-smajic-cv.pdf"
              className="w-full min-h-0 flex-1 bg-white rounded"
            />
            <p className="text-gray-400 text-xs sm:text-sm mt-2 shrink-0">
              If your browser cannot preview the PDF, use the download button.
            </p>
            <a
              href="/ragib-smajic-cv.pdf"
              download
              className="inline-flex self-start shrink-0 mt-2 sm:mt-4 px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium"
            >
              Download CV (PDF)
            </a>
          </div>
        </dialog>
      )}
    </>
  );
}
