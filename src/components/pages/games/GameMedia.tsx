import type { GameConfig } from "../../../config/games";
import type { GameDTO } from "../../../types/Game";
import ImageSwiper from "./ImageSwiper";

interface Props {
  media: GameConfig["media"];
  game: GameDTO;
}

export default function GameMedia({ media, game }: Props) {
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
              : "relative aspect-video min-h-64 bg-background-dark lg:aspect-auto lg:min-h-72"
          }
        >
          <div className="absolute inset-0">
            {media.images?.length ? (
              <ImageSwiper images={media.images} title={game.title} />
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
      <figcaption className="px-5 py-3 text-sm text-gray-300">
        {caption}
      </figcaption>
    </figure>
  );
}
