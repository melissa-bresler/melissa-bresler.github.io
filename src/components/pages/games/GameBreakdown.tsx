import { Grid, Typography } from "@mui/material";
import moment from "moment";
import { Card } from "../../Card";
import styles from "../../../styles/GameBreakdown.module.css";
import classNames from "clsx";
import ImageSwiper from "./ImageSwiper";
import { useDarkMode } from "../../../hooks/useDarkMode";
import { useGetGameBySlugQuery } from "../../../api/gameQueries";
import { useEffect } from "react";
import Spinner from "../../Spinner";
import ErrorPage from "../../ErrorPage";

const GameBreakdown: React.FC<{
  isMobile: boolean;
  logos: { name: string; alt: string; invert: boolean }[];
  GameComponent?: React.FC;
  gameArt: { src: string; alt: string };
  images?: string[];
  name: string;
  setGameId: React.Dispatch<React.SetStateAction<string | undefined>>;
}> = ({ isMobile, logos, gameArt, GameComponent, name, setGameId, images }) => {
  const isDarkMode = useDarkMode();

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
          <Grid
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Grid sx={{ width: "50%" }}>
              <Card>
                <div className={styles.card}>
                  <Typography variant="overline" fontSize={16}>
                    {gameData.status}
                  </Typography>
                </div>
              </Card>
            </Grid>
            <Grid sx={{ width: "50%" }}>
              <Card>
                <div style={{ display: "flex" }}>
                  {logos.map((logo, index) => (
                    <div key={index}>
                      <img
                        src={logo.name}
                        alt={logo.alt}
                        className={classNames(
                          styles.image,
                          logo.invert && "invert-on-dark",
                        )}
                        style={{ margin: 5 }}
                      />
                    </div>
                  ))}
                </div>
              </Card>
            </Grid>
          </Grid>
          <Card>
            <Typography variant="h5" style={{ color: "light-grey" }}>
              {displayDate}
            </Typography>
          </Card>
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
