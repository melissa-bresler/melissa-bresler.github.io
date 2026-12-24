import React, { useState } from "react";
import GameCarousel from "../components/pages/home/GameCarousel";
import CraneOverlay from "../components/pages/home/CraneOverlay";
import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import CustomButton from "../components/CustomButton";
import { useGetGamesQuery } from "../api/gameQueries";
import Spinner from "../components/Spinner";
import ErrorPage from "../components/ErrorPage";

const Home: React.FC = () => {
  const { data: games, isLoading, isError, error } = useGetGamesQuery();

  const [paused, setPaused] = useState(false);

  if (isLoading) {
    return <Spinner />;
  }

  if (isError || !games) {
    return <ErrorPage error={error} />;
  }

  return (
    <main className="box-border min-h-[calc(100dvh-4rem)] bg-background-light px-3 py-5 text-text-primary sm:px-8 lg:py-7 [@media(max-height:820px)]:py-3 dark:bg-background-dark dark:text-white">
      <header className="mb-5 text-center [@media(max-height:820px)]:mb-3">
        <h1 className="m-0 font-arcade text-3xl max-[360px]:text-2xl font-bold sm:text-4xl">
          Select your game
        </h1>
        <p className="mt-1 mb-0 text-sm text-text-secondary sm:text-base dark:text-text-muted">
          Play with the claw, or select a card to explore a project.
        </p>
      </header>
      <section
        aria-label="Claw machine"
        className="mx-auto max-w-page overflow-hidden rounded-machine bg-surface-dark p-1.5 pb-0! text-white sm:p-2.5"
      >
        <CraneOverlay
          playbackControl={
            <CustomButton
              variant="secondary"
              className="size-11 justify-self-end p-0!"
              aria-label={paused ? "Resume carousel" : "Pause carousel"}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <PlayArrowIcon /> : <PauseIcon />}
            </CustomButton>
          }
        >
          <GameCarousel games={games} paused={paused} />
        </CraneOverlay>
      </section>
      {games.some((game) => game.starred) && (
        <p className="mt-5 mb-0 text-center text-sm text-text-secondary dark:text-text-muted">
          <span aria-hidden="true">★</span> Featured project
        </p>
      )}
    </main>
  );
};

export default Home;
