const unityStack = ["Unity", "C#"] as const;

export const gameTechnologies = {
  adventureExe: unityStack,
  biosynth: unityStack,
  "kaaxs-dawn": unityStack,
  "memory-meltdown": ["Swift"],
} as const;

export function getTechnologies(slug: string): readonly string[] {
  return Object.hasOwn(gameTechnologies, slug)
    ? gameTechnologies[slug as keyof typeof gameTechnologies]
    : [];
}
