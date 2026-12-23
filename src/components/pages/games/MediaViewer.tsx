import Modal from "@mui/material/Modal";
import { useRef } from "react";

interface Props {
  title: string;
  images: string[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

const control =
  "size-11 cursor-pointer rounded-full border-0 bg-surface-dark text-2xl text-white hover:text-arcade-yellow";

export default function MediaViewer({
  title,
  images,
  index,
  onChange,
  onClose,
}: Props) {
  const start = useRef<number | null>(null);
  const multiple = images.length > 1;

  function move(step: number) {
    if (multiple) onChange((index + step + images.length) % images.length);
  }

  return (
    <Modal
      open
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="box-border grid h-dvh grid-rows-[auto_minmax(0,1fr)_auto] gap-2 bg-black/90 p-3 text-white outline-none sm:p-5"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <button
          type="button"
          className={control + " justify-self-end"}
          aria-label="Close viewer"
          onClick={onClose}
        >
          ×
        </button>
        <img
          src={images[index]}
          alt={multiple ? title + " screenshot " + (index + 1) : title}
          className="max-h-full max-w-full place-self-center object-contain"
          onTouchStart={(event) => {
            start.current =
              event.touches.length === 1 ? event.touches[0].clientX : null;
          }}
          onTouchEnd={(event) => {
            if (start.current === null) return;
            const distance = start.current - event.changedTouches[0].clientX;
            if (Math.abs(distance) > 50) move(Math.sign(distance));
            start.current = null;
          }}
        />
        {multiple && (
          <div className="flex items-center justify-center gap-5 justify-self-center">
            <button
              type="button"
              className={control}
              aria-label="Previous screenshot"
              onClick={() => move(-1)}
            >
              ←
            </button>
            <span aria-live="polite" className="text-sm tabular-nums">
              {index + 1} / {images.length}
            </span>
            <button
              type="button"
              className={control}
              aria-label="Next screenshot"
              onClick={() => move(1)}
            >
              →
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
}
