import type { ProgressQueryResult } from "@/sanity.types";

type ExpandedModule =
  NonNullable<
    NonNullable<ProgressQueryResult["course"]>["modules"]
  >[number];

type CompletedLesson =
  ProgressQueryResult["completedLessons"][number];

export function calculateTotalLessons(
  modules: ExpandedModule[] | null
): number {
  if (!modules) return 0;

  return modules.reduce(
    (acc, module) => acc + (module.lessons?.length ?? 0),
    0
  );
}

export function calculateCourseProgress(
  modules: ExpandedModule[] | null,
  completedLessons: CompletedLesson[]
): number {
  const totalLessons = calculateTotalLessons(modules);
  const totalCompleted = completedLessons.length;

  return totalLessons > 0
    ? Math.round((totalCompleted / totalLessons) * 100)
    : 0;
}