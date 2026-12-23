import StarIcon from "@mui/icons-material/Star";
import { getTechnologies } from "../../../config/gameTechnologies";
import type { Game, GameDTO } from "../../../types/Game";
import CustomButton from "../../CustomButton";
import StatusBadge from "../../StatusBadge";

type Props = Game & Pick<GameDTO, "status"> & { onExplore: () => void };

export default function GamePreviewCard({
  title,
  slug,
  description,
  platforms,
  logo,
  starred,
  status,
  onExplore,
}: Props) {
  const metadata = [platforms.join(" / "), getTechnologies(slug).join(" / ")]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="relative box-border flex w-[min(85vw,clamp(17rem,calc(25vw_-_1rem),22rem))] flex-col rounded-lg border-2 border-solid border-transparent bg-surface-dark p-3 font-sans text-white transition-colors select-none hover:border-arcade-yellow has-focus-visible:border-arcade-yellow">
      <div className="flex aspect-[12/7] items-center justify-center rounded bg-artwork">
        {logo && (
          <img
            src={`/${logo}`}
            alt={title}
            className="size-4/5 object-contain"
            draggable={false}
          />
        )}
      </div>
      <h3
        className={`mt-3 mb-1 flex items-center gap-1 text-xl leading-6 font-semibold ${starred ? "text-arcade-yellow" : ""}`}
      >
        {starred && (
          <StarIcon titleAccess="Featured project" fontSize="small" />
        )}
        {title}
      </h3>
      <span className="text-xs text-text-muted">{metadata}</span>
      <p className="mt-2 mb-4 line-clamp-3 min-h-[4.125rem] text-sm leading-[1.375rem] text-gray-300">
        {description}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-0 border-t border-solid border-white/15 pt-3">
        {status && <StatusBadge status={status} compact />}
        <CustomButton
          variant="ghost"
          size="sm"
          aria-label={`Explore ${title}`}
          aria-haspopup="dialog"
          onClick={onExplore}
          className="ml-auto p-0! after:absolute after:inset-0 hover:no-underline!"
        >
          Explore →
        </CustomButton>
      </div>
    </article>
  );
}
