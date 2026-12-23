import React, { useState } from "react";
import { Container } from "@mui/material";
import GameBreakdown from "../../components/pages/games/GameBreakdown";
import csharplogo from "../../assets/pages/games/c-sharp-logo.png";
import unitylogo from "../../assets/pages/games/unity-logo.png";
import chapterStats from "../../assets/pages/games/AdventureExe/chapter-stats-introduced.png";
import { BackToHomeButton } from "../../components/BackToHomeButton";
// import AdventureExeGame from "../../components/pages/games/AdventureExeGame"; //This is currently a test file and not the actual game
import BlogSection from "../../components/pages/games/BlogSection";
import { useGetBlogPostsByGameIdQuery } from "../../api/gameQueries";
import Spinner from "../../components/Spinner";
import ConstructionWarning from "../../components/ConstructionWarning";
import { useIsMobile } from "../../hooks/useIsMobile";

const AdventureExe: React.FC = () => {
  const isMobile = useIsMobile();
  const name = "adventureExe";
  const [gameId, setGameId] = useState<string | undefined>();

  const {
    data: posts,
    isLoading,
    isError,
  } = useGetBlogPostsByGameIdQuery(gameId);

  return (
    <>
      <BackToHomeButton />
      <Container sx={{ marginTop: 4 }}>
        <GameBreakdown
          isMobile={isMobile}
          logos={[
            { name: csharplogo, alt: "C# Logo", invert: false },
            { name: unitylogo, alt: "Unity Logo", invert: true },
          ]}
          gameArt={{
            src: chapterStats, //TODO: Change this later
            alt: name,
          }}
          // GameComponent={AdventureExeGame} //TODO: Uncomment after importing actual game
          GameComponent={ConstructionWarning}
          setGameId={setGameId}
          name={name}
        />
        {isLoading && <Spinner />}

        {isError && <p>Unable to load development logs.</p>}

        {posts && posts.length > 0 && (
          <BlogSection isMobile={isMobile} entries={posts} />
        )}
      </Container>
    </>
  );
};

export default AdventureExe;
