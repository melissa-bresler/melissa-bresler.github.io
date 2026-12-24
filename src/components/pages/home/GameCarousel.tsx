import React, { useState } from "react";
import Marquee from "react-fast-marquee";
import GamePreviewCard from "./GamePreviewCard";
import GamePreviewDialog from "./GamePreviewDialog";
import { GameDTO } from "../../../types/Game";

interface Props {
  games: GameDTO[];
  paused: boolean;
}

// TODO: Still needs crane functionality to be added  so that crane can select a game
const GameCarousel: React.FC<Props> = ({ games, paused }) => {
  const [selectedGame, setSelectedGame] = useState<GameDTO | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false);
  const isPaused = paused || !!selectedGame || isHovering || hasKeyboardFocus;

  const carouselItems = games.map((game) => (
    <div
      key={game.id}
      className="px-2"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onFocus={(event) =>
        setHasKeyboardFocus(event.target.matches(":focus-visible"))
      }
      onBlur={() => setHasKeyboardFocus(false)}
    >
      <GamePreviewCard {...game} onExplore={() => setSelectedGame(game)} />
    </div>
  ));

  return (
    <>
      <Marquee
        autoFill
        className="pb-5 pt-1"
        play={!isPaused}
        gradient={false}
        speed={30}
        pauseOnHover={false} // This is too sensitive as it pauses when the mouse is anywhere near it
      >
        {carouselItems}
      </Marquee>

      <GamePreviewDialog
        open={selectedGame !== null}
        handleClose={() => setSelectedGame(null)}
        game={selectedGame}
      />
    </>
  );
};

export default GameCarousel;
