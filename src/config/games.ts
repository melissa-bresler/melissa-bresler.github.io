import type { ComponentType } from "react";
import type { GameDTO } from "../types/Game";
import { loadImagesFromFolder } from "../assets/loadImages";
import memoryArt from "../assets/pages/games/MemoryMeltdown/madness-1.png";
import partyArt from "../assets/pages/games/PartyMissions/home-screen.png";
import kaaxArt from "../assets/pages/games/KaaxsDawn/Slideshow/save-slots.png";
import biosynthArt from "../assets/pages/games/Biosynth/milanote.png";
import ConstructionWarning from "../components/ConstructionWarning";

type GameSlot = ComponentType<{ game: GameDTO }>;
export type Technology = "Unity" | "C#" | "Swift";

export interface GameConfig {
  slug: string;
  label: string;
  genre?: string;
  technologies: readonly Technology[];
  media:
    | { artwork: string; images?: string[]; portrait?: boolean }
    | { Preview: GameSlot };
  showDevLog?: boolean;
  ExtraContent?: GameSlot;
}

const unityStack = ["Unity", "C#"] as const;

export const games: GameConfig[] = [
  {
    slug: "adventureExe",
    label: "Adventure.exe",
    genre: "2D adventure",
    technologies: unityStack,
    media: { Preview: ConstructionWarning },
    showDevLog: true,
  },
  {
    slug: "memory-meltdown",
    label: "Memory Meltdown",
    technologies: ["Swift"],
    media: {
      artwork: memoryArt,
      portrait: true,
      images: loadImagesFromFolder("mm"),
    },
  },
  {
    slug: "kaaxs-dawn",
    label: "Kaax's Dawn",
    genre: "3D adventure",
    technologies: unityStack,
    media: { artwork: kaaxArt, images: loadImagesFromFolder("kd") },
    showDevLog: true,
  },
  {
    slug: "biosynth",
    label: "Biosynth",
    technologies: unityStack,
    media: { artwork: biosynthArt },
  },
  {
    slug: "party-missions",
    label: "Party Missions",
    technologies: ["Swift"],
    media: {
      artwork: partyArt,
      portrait: true,
      images: loadImagesFromFolder("pm"),
    },
    showDevLog: true,
  },
];

export function getTechnologies(slug: string) {
  return games.find((game) => game.slug === slug)?.technologies ?? [];
}
