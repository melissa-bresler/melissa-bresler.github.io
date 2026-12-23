import styles from "../../styles/Pacman.module.css";
import React, { useRef } from "react";
import classNames from "clsx";
import pelletimg from "../../assets/pages/about/pellet.png";
import { MOBILE_PATH, DESKTOP_PATH, SPRITE_URL } from "./constants";
import { usePellets } from "./usePellets";
import { usePacmanAnimation } from "./usePacmanAnimation";

export interface Props {
  onPacmanClick?: () => void;
  isMobile: boolean;
}

const PacmanEasterEgg: React.FC<Props> = ({ onPacmanClick, isMobile }) => {
  const pacmanRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  const { pellets, setPellets } = usePellets(pathRef, isMobile);

  usePacmanAnimation({
    pathRef,
    pacmanRef,
    isMobile,
    setPellets,
  });

  return (
    <div className={styles.wrapper}>
      <svg
        className={styles.svg}
        viewBox="300 -650 950 450"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          ref={pathRef}
          d={isMobile ? MOBILE_PATH : DESKTOP_PATH}
          fill="none"
          stroke="transparent"
          strokeWidth="2"
        />
      </svg>

      {pellets.map(
        (pellet) =>
          !pellet.eaten && (
            <img
              key={pellet.id}
              src={pelletimg}
              alt="Pellet"
              className={classNames("invert-on-dark", styles.pellet)}
              style={{
                left: `${((pellet.position.x - 300) / 950) * 100}%`,
                top: `${((pellet.position.y + 650) / 450) * 100}%`,
              }}
            />
          ),
      )}

      <div
        ref={pacmanRef}
        className={styles.pacman}
        onClick={onPacmanClick}
        role="button"
        aria-label="Hidden Pac-Man"
        style={{
          backgroundImage: `url("${SPRITE_URL}")`,
        }}
      />
    </div>
  );
};

export default PacmanEasterEgg;
