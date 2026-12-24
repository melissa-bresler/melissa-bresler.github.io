import React, { useEffect, useEffectEvent, useRef, useState } from "react";
import styles from "../../../styles/CraneOverlay.module.css";
import CustomButton from "../../CustomButton";

interface Props {
  children: React.ReactNode;
  playbackControl: React.ReactNode;
}

const CraneOverlay = ({ children, playbackControl }: Props) => {
  const rail = useRef<HTMLDivElement>(null);
  const [xPosition, setXPosition] = useState(0);
  const [clawFrame, setClawFrame] = useState(0);
  const [isDropping, setIsDropping] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const isAnimating = isDropping || isResetting;

  const moveDirection = useRef<null | "left" | "right">(null);
  const animationFrameId = useRef<number | null>(null);

  const travel = () => rail.current?.clientWidth || 1;
  const frameWidth = 100;

  const move = () => {
    const speed = 2 / travel();
    const direction = moveDirection.current;
    setXPosition((prevX) => {
      const newX =
        direction === "left"
          ? Math.max(prevX - speed, 0)
          : Math.min(prevX + speed, 1);
      return newX;
    });
    animationFrameId.current = requestAnimationFrame(move);
  };

  const startMoving = (direction: "left" | "right") => {
    if (isAnimating) return;

    moveDirection.current = direction;
    if (!animationFrameId.current) move();
  };

  const stopMoving = () => {
    if (isResetting) return;
    moveDirection.current = null;
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
      animationFrameId.current = null;
    }
  };

  const handleDrop = () => {
    if (isAnimating) return;

    stopMoving();
    setIsDropping(true);

    const frames = [0, 1, 2, 3, 0]; // open → closing → closed → opening → open
    let i = 0;

    const animateClaw = () => {
      setClawFrame(frames[i]);
      i++;
      if (i < frames.length) {
        setTimeout(animateClaw, 400);
      }
    };

    animateClaw();
    setTimeout(() => setIsDropping(false), 2000);
  };

  const handleReset = () => {
    if (isAnimating || xPosition === 0) return;

    stopMoving();
    setIsResetting(true);

    let position = xPosition;

    const animateBack = () => {
      position = Math.max(position - 5 / travel(), 0);
      setXPosition(position);

      if (position === 0) {
        animationFrameId.current = null;
        setIsResetting(false);
        return;
      }

      animationFrameId.current = requestAnimationFrame(animateBack);
    };

    animationFrameId.current = requestAnimationFrame(animateBack);
  };

  useEffect(() => {
    return () => {
      if (animationFrameId.current)
        cancelAnimationFrame(animationFrameId.current);
    };
  }, []);

  const handleShortcut = useEffectEvent((event: KeyboardEvent) => {
    if (!["ArrowLeft", "ArrowRight", " "].includes(event.key)) return;
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target;
    if (
      target !== document.body &&
      !(
        target instanceof HTMLElement &&
        target.closest("[data-crane-controls]") &&
        event.key !== " "
      )
    )
      return;
    if (document.querySelector('[role="dialog"]')) return;
    event.preventDefault();
    if (event.repeat) return;
    if (event.key === " ") handleDrop();
    else startMoving(event.key === "ArrowLeft" ? "left" : "right");
  });
  const endMovement = useEffectEvent(stopMoving);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => handleShortcut(event);
    const onBlur = () => endMovement();
    const onKeyUp = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight")
        endMovement();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  const buttonStyles =
    "min-h-11 min-w-11 px-2! max-[360px]:px-1! text-sm! sm:px-5! whitespace-nowrap select-none";

  function movementButton(direction: "left" | "right") {
    return (
      <CustomButton
        aria-label={`Move claw ${direction}`}
        disabled={isAnimating}
        className={`${buttonStyles} touch-none text-xl!`}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          startMoving(direction);
        }}
        onLostPointerCapture={stopMoving}
        onClick={(event) => {
          if (event.detail !== 0) return;
          const step = (direction === "left" ? -30 : 30) / travel();
          setXPosition((x) => Math.max(0, Math.min(1, x + step)));
        }}
      >
        {direction === "left" ? "←" : "→"}
      </CustomButton>
    );
  }

  return (
    <>
      <div className="@container rounded-t-lg bg-machine-light px-1 sm:px-3 dark:bg-machine-dark">
        <div className={styles.track} aria-hidden="true">
          <div className="absolute inset-x-0 top-6 h-1.5 rounded-full bg-text-secondary" />
          <div ref={rail} className="relative mx-[50px]">
            <div
              className={styles.craneWrapper}
              style={{ left: `${xPosition * 100}%` }}
            >
              <div
                className={`${styles.crane} ${isDropping ? styles.drop : ""}`}
                style={{
                  backgroundPosition: `-${clawFrame * frameWidth}px 0px`,
                }}
              />
            </div>
          </div>
        </div>
        {children}
      </div>
      <div
        data-crane-controls
        className="flex flex-wrap items-center justify-center gap-1 max-[360px]:gap-0.5 py-3 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-3 sm:px-4"
      >
        <span className="hidden font-arcade text-xs text-text-muted lg:block">
          ← → Move · Space Drop
        </span>
        <div className="flex flex-wrap justify-center gap-1 max-[360px]:gap-0.5 sm:col-start-2 sm:gap-3">
          {movementButton("left")}
          <CustomButton
            aria-label="Drop claw"
            onClick={handleDrop}
            disabled={isAnimating}
            className={`${buttonStyles} font-arcade! font-bold! uppercase`}
          >
            Drop<span className="hidden min-[360px]:inline">claw</span>
          </CustomButton>
          {movementButton("right")}
          <CustomButton
            variant="secondary"
            onClick={handleReset}
            disabled={isAnimating}
            className={buttonStyles}
          >
            Reset
          </CustomButton>
        </div>
        {playbackControl}
      </div>
    </>
  );
};

export default CraneOverlay;
