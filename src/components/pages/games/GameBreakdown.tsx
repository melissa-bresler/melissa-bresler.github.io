import { Grid, Typography } from "@mui/material";
import moment from "moment";
import { Card } from "../../Card";
import StatusBadge from "../../StatusBadge";
import Tag from "../../Tag";
import csharp from "../../../assets/pages/games/c-sharp-logo.png";
import unity from "../../../assets/pages/games/unity-logo.png";
import swift from "../../../assets/pages/games/swift-logo.png";
import ImageSwiper from "./ImageSwiper";
import { useDarkMode } from "../../../hooks/useDarkMode";
import { useGetGameBySlugQuery } from "../../../api/gameQueries";
import { useEffect } from "react";
import Spinner from "../../Spinner";
import ErrorPage from "../../ErrorPage";

const technologyLogos = { "C#": csharp, Unity: unity, Swift: swift };

const GameBreakdown: React.FC<{
  isMobile: boolean;
  technologies: readonly (keyof typeof technologyLogos)[];
  GameComponent?: React.FC;
  gameArt: { src: string; alt: string };
  images?: string[];
  name: string;
  setGameId: React.Dispatch<React.SetStateAction<string | undefined>>;
}> = ({
  isMobile,
  technologies,
  gameArt,
  GameComponent,
  name,
  setGameId,
  images,
}) => {
  const { isDarkMode } = useDarkMode();

  const {
    data: gameData,
    isLoading,
    isError,
    error,
  } = useGetGameBySlugQuery(name);

  useEffect(() => {
    if (gameData) {
      setGameId(gameData.id);
    }
  }, [gameData, setGameId]);

  if (isLoading) {
    return <Spinner />;
  }

  if (isError || !gameData) {
    return <ErrorPage error={error} />;
  }

  const displayDate = moment(gameData.createdAt).format("DD-MM-YYYY");
  const direction = isMobile ? "column" : "row";

  return (
    <>
      <Grid sx={{ display: "flex", height: "100%", flexDirection: direction }}>
        <Grid
          sx={{
            width: isMobile ? "100%" : "50%",
            display: "flex",
            flexDirection: "column",
            paddingBottom: isMobile ? "1rem" : "",
          }}
        >
          <div className="mb-2 self-center">
            <StatusBadge status={gameData.status} />
          </div>
          <Typography variant="h4" sx={{ textAlign: "center" }}>
            {gameData.title}
          </Typography>
          <Typography
            variant="overline"
            fontSize={14}
            sx={{
              textAlign: "center",
              width: "100%",
              display: "flex",
              justifyContent: "center",
              margin: 0,
            }}
            gutterBottom
          >
            {gameData.platforms.join(" | ")}
          </Typography>
          <Card>
            <Typography
              variant="body1"
              component="p"
              sx={{ textAlign: "justify" }}
            >
              {gameData.longDescription}
            </Typography>
          </Card>
          <div className="my-4 flex flex-wrap justify-center gap-6 border-t border-solid border-x-0 border-b-0 border-border-light pt-4 dark:border-border-dark">
            {technologies.length > 0 && (
              <div>
                <div className="mb-2 text-xs font-medium uppercase text-text-secondary dark:text-text-muted">
                  Built with
                </div>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((technology) => (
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
                </div>
              </div>
            )}
            <div>
              <div className="mb-2 text-xs font-medium uppercase text-text-secondary dark:text-text-muted">
                Project date
              </div>
              {displayDate}
            </div>
          </div>
        </Grid>
        <Grid
          sx={{
            width: isMobile ? "100%" : "50%",
            marginLeft: "5px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {GameComponent ? (
            <GameComponent />
          ) : images && images.length > 0 ? (
            <ImageSwiper images={images} isDarkMode={isDarkMode} />
          ) : (
            <img
              src={gameArt.src}
              alt={gameArt.alt}
              style={{ width: "90%", height: "auto", margin: 5 }}
            />
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default GameBreakdown;
