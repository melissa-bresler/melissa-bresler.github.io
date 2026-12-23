import {
  useGetBlogPostsByGameIdQuery,
  useGetGameBySlugQuery,
} from "../api/gameQueries";
import { BackToHomeButton } from "../components/BackToHomeButton";
import ErrorPage from "../components/ErrorPage";
import Spinner from "../components/Spinner";
import BlogSection from "../components/pages/games/BlogSection";
import GameBreakdown from "../components/pages/games/GameBreakdown";
import type { GameConfig } from "../config/games";
import { useIsMobile } from "../hooks/useIsMobile";

function DevelopmentLog({
  gameId,
  isMobile,
}: {
  gameId: string;
  isMobile: boolean;
}) {
  const {
    data: posts,
    isLoading,
    isError,
  } = useGetBlogPostsByGameIdQuery(gameId);
  if (isLoading) return <Spinner />;
  if (isError) return <p>Unable to load development logs.</p>;
  if (!posts?.length) return null;
  return <BlogSection isMobile={isMobile} entries={posts} />;
}

export default function GamePage({ config }: { config: GameConfig }) {
  const isMobile = useIsMobile();
  const {
    data: game,
    isLoading,
    isError,
    error,
  } = useGetGameBySlugQuery(config.slug);
  const { ExtraContent, showDevLog } = config;

  return (
    <main className="min-h-[calc(100dvh-4rem)] bg-background-light text-text-primary dark:bg-background-dark dark:text-white">
      <div className="mx-auto box-border max-w-page px-5 pt-4 pb-14 sm:px-8 lg:px-12 lg:pt-6">
        <div className="mb-5 lg:mb-7">
          <BackToHomeButton />
        </div>
        {isLoading ? (
          <Spinner />
        ) : isError || !game ? (
          <ErrorPage error={error} />
        ) : (
          <>
            <GameBreakdown gameData={game} config={config} />
            {ExtraContent && <ExtraContent game={game} />}
            {showDevLog && (
              <DevelopmentLog gameId={game.id} isMobile={isMobile} />
            )}
          </>
        )}
      </div>
    </main>
  );
}
