import moment from "moment";
import StatusBadge from "../../StatusBadge";
import Tag from "../../Tag";
import GameMedia from "./GameMedia";
import type { GameConfig, Technology } from "../../../config/games";
import type { GameDTO } from "../../../types/Game";
import csharp from "../../../assets/pages/games/c-sharp-logo.png";
import unity from "../../../assets/pages/games/unity-logo.png";
import swift from "../../../assets/pages/games/swift-logo.png";
const technologyLogos: Record<Technology, string> = {
  "C#": csharp,
  Unity: unity,
  Swift: swift,
};

interface Props {
  gameData: GameDTO;
  config: GameConfig;
}

export default function GameBreakdown({ gameData, config }: Props) {
  const { title, status, platforms, longDescription, createdAt } = gameData;
  const subtitle = [config.genre, ...platforms].filter(Boolean).join(" · ");
  const date = moment.utc(createdAt);

  return (
    <section
      aria-labelledby="game-title"
      className="grid gap-8 lg:grid-cols-2 lg:gap-10"
    >
      <div className="min-w-0 lg:flex lg:flex-col lg:items-start">
        {status && <StatusBadge status={status} />}
        <h1
          id="game-title"
          className="mt-3 mb-1 text-[clamp(2rem,4vw,3rem)] leading-tight font-bold tracking-tight wrap-anywhere"
        >
          {title}
        </h1>
        {subtitle && (
          <p className="m-0 text-base leading-relaxed text-text-secondary dark:text-text-muted">
            {subtitle}
          </p>
        )}
        <p className="my-6 max-w-prose text-base leading-7 whitespace-pre-line">
          {longDescription}
        </p>
        <dl className="m-0 flex flex-wrap lg:mt-auto lg:self-stretch gap-x-12 gap-y-4 border-0 border-t border-solid border-border-light pt-5 dark:border-border-dark [&_dd]:m-0 [&_dt]:mb-2 [&_dt]:text-xs [&_dt]:font-medium [&_dt]:uppercase [&_dt]:text-text-secondary dark:[&_dt]:text-text-muted">
          {config.technologies.length > 0 && (
            <div>
              <dt>Built with</dt>
              <dd className="flex flex-wrap gap-2">
                {config.technologies.map((technology) => (
                  <Tag key={technology}>
                    <img
                      src={technologyLogos[technology]}
                      alt=""
                      className={
                        technology === "Unity"
                          ? "size-4 object-contain dark:invert"
                          : "size-4 object-contain"
                      }
                    />
                    {technology}
                  </Tag>
                ))}
              </dd>
            </div>
          )}
          {date.isValid() && (
            <div>
              <dt>Project date</dt>
              <dd className="leading-7">
                <time dateTime={date.format("YYYY-MM")}>
                  {date.format("MMMM YYYY")}
                </time>
              </dd>
            </div>
          )}
        </dl>
      </div>
      <GameMedia media={config.media} game={gameData} />
    </section>
  );
}
