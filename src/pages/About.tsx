import { useState } from "react";
import { useDarkMode } from "../hooks/useDarkMode";
import { useIsMobile } from "../hooks/useIsMobile";
import photo from "../assets/pages/about/about-me-photo.png";
import machine from "../assets/pages/about/arcade-machine.png";
import ghosts from "../assets/pages/about/ghosts.png";
import colouredGhosts from "../assets/pages/about/ghosts-coloured.png";
import PacmanEasterEgg from "../components/PacmanEasterEgg/PacMan";
import InputDialog from "../components/InputDialog";

const About: React.FC = () => {
  const isMobile = useIsMobile();
  const darkMode = useDarkMode();
  const [dialogOpen, setDialogOpen] = useState(false);

  const toggleDarkMode = () => {
    const isDark = document.body.classList.toggle("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  const secretText =
    "One of the things I've always liked about games is the easter eggs hidden inside them, so I thought I'd add a few of my own into this website as well.";

  return (
    <>
      <InputDialog
        open={dialogOpen}
        setOpen={setDialogOpen}
        title="Can you guess the code?"
        content={secretText}
      />
      <main className="box-border grid min-h-[calc(100dvh-56px)] content-center bg-background-light bg-radial-[ellipse_95%_90%_at_bottom_right] from-arcade-pink/25 to-transparent px-6 pt-10 pb-24 text-text-primary min-[600px]:min-h-[calc(100dvh-64px)] min-[600px]:px-[7vw] min-[600px]:pt-16 min-[600px]:pb-40 dark:bg-background-dark dark:from-arcade-pink/20 dark:text-white">
        <div className="relative mx-auto grid w-full max-w-[58rem] items-center min-[600px]:right-[min(6vw,6rem)] min-[600px]:grid-cols-[2fr_3fr] min-[600px]:gap-[8%]">
          {!isMobile && (
            <img
              src={machine}
              alt="Arcade machine"
              className="w-full max-w-72 justify-self-center dark:invert"
            />
          )}
          <section aria-labelledby="about-title">
            <div className="mb-6 flex items-center justify-center min-[600px]:justify-between">
              <h1
                id="about-title"
                className="m-0 text-4xl font-bold tracking-tight lg:text-5xl"
              >
                About Me
              </h1>
              {!isMobile && (
                <img
                  src={darkMode ? colouredGhosts : ghosts}
                  alt="Arcade ghosts"
                  className="size-14 lg:size-16"
                />
              )}
            </div>
            {isMobile && (
              <img
                src={photo}
                alt="Portrait of Melissa Bresler"
                className="mx-auto mb-6 block size-28 rounded-full object-cover"
              />
            )}
            <div className="flex flex-col gap-6 text-base leading-relaxed [&>p]:m-0">
              <p>
                I’m a software developer based in the UK with a strong interest
                in game development.
                {!isMobile &&
                  " Outside of my day job, I’ve been teaching myself how to design and build games, starting with small side projects and gradually picking up the skills involved along the way."}
              </p>
              <p>
                This site is where I share what I’ve worked on so far. It’s a
                mix of finished games and works in progress, along with some
                notes on how things are going.
                {!isMobile &&
                  " I enjoy experimenting with mechanics, exploring new tools, and figuring out how to make something that’s fun to play."}
              </p>
              <p>
                It’s an ongoing process, but one I really enjoy and want to keep
                building on. Thanks for taking a look.
              </p>
              <p className="text-sm text-text-secondary dark:text-text-muted">
                PS: There’s a hidden button on this page somewhere...
              </p>
            </div>
          </section>
        </div>
      </main>
      {/* Used https://picsvg.com to get svg file from img */}
      {/* Used https://yqnn.github.io/svg-path-editor/ for the svg path edit */}
      <PacmanEasterEgg onPacmanClick={toggleDarkMode} isMobile={isMobile} />
    </>
  );
};

export default About;
