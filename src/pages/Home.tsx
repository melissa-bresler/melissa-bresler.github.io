import React from "react";
import GameCarousel from "../components/pages/home/GameCarousel";
import CraneOverlay from "../components/pages/home/CraneOverlay";
import styles from "../styles/Home.module.css";
import { useGetGamesQuery } from "../api/gameQueries";
import Spinner from "../components/Spinner";
import ErrorPage from "../components/ErrorPage";

const Home: React.FC = () => {
  const { data: games, isLoading, isError, error } = useGetGamesQuery();

  if (isLoading) {
    return <Spinner />;
  }

  if (isError || !games) {
    return <ErrorPage error={error} />;
  }

  return (
    <div className={styles.homeContainer}>
      <GameCarousel games={games} />
      <CraneOverlay />
    </div>
  );
};

export default Home;
