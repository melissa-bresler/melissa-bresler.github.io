import { useRef, useState } from "react";
import type { Swiper } from "swiper";
import MediaViewer from "./MediaViewer";
import type { GameConfig } from "../../../config/games";
import type { GameDTO } from "../../../types/Game";
import ImageSwiper from "./ImageSwiper";

interface Props {
  media: GameConfig["media"];
  game: GameDTO;
}

export default function GameMedia({ media, game }: Props) {
  const swiper = useRef<Swiper | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  function openViewer() {
    swiper.current?.autoplay.stop();
    setIndex(swiper.current?.realIndex ?? 0);
  }

  function closeViewer() {
    if (swiper.current && index !== null) {
      swiper.current.slideToLoop(index, 0);
      swiper.current.autoplay.start();
    }
    setIndex(null);
  }

  const caption =
    "Preview" in media
      ? "Development preview"
      : media.images?.length
        ? "Game screenshots"
        : "Concept artwork";

  return (
    <figure className="m-0 min-w-0 overflow-hidden rounded-card bg-surface-dark text-white lg:grid lg:grid-rows-[1fr_auto]">
      {"Preview" in media ? (
        <div className="grid min-h-64 place-items-center bg-background-dark p-5 wrap-anywhere sm:min-h-72">
          <media.Preview game={game} />
        </div>
      ) : (
        <div
          className={
            media.portrait
              ? "relative h-[clamp(22rem,58dvh,32rem)] bg-background-dark lg:h-auto lg:min-h-72"
              : "relative aspect-video min-h-64 w-full max-w-full bg-background-dark lg:aspect-auto lg:min-h-72"
          }
        >
          <div className="absolute inset-0">
            {media.images?.length ? (
              <ImageSwiper
                onSwiper={(instance) => {
                  swiper.current = instance;
                }}
                images={media.images}
                title={game.title}
              />
            ) : (
              <img
                src={media.artwork}
                alt={game.title}
                className="block size-full object-contain"
              />
            )}
          </div>
        </div>
      )}
      <figcaption className="flex items-center justify-between gap-2 px-5 text-sm text-gray-300">
        <span className="py-3">{caption}</span>
        {"artwork" in media && (
          <>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={openViewer}
              className="min-h-11 cursor-pointer border-0 bg-transparent p-0 text-sm text-gray-300 hover:text-arcade-yellow"
            >
              <span aria-hidden="true">↗ </span>Full screen
            </button>
            {index !== null && (
              <MediaViewer
                title={game.title}
                images={media.images?.length ? media.images : [media.artwork]}
                index={index}
                onChange={setIndex}
                onClose={closeViewer}
              />
            )}
          </>
        )}
      </figcaption>
    </figure>
  );
}
