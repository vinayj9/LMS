import { defineQuery } from "groq";
import { sanityFetch } from "../live";
import type { GetEnrolledCoursesQueryResult } from "@/sanity.types";

const getEnrolledCoursesQuery = defineQuery(`
*[_type == "student" && clerkId == $clerkId][0] {
  "enrolledCourses": *[_type == "enrollment" && student._ref == ^._id] {
    ...,
    "course": course-> {
      ...,
      "slug": slug.current,
      "category": category->{...},
      "instructor": instructor->{...}
    }
  }
}
`);

export async function getEnrolledCourses(
  clerkId: string
): Promise<NonNullable<GetEnrolledCoursesQueryResult>["enrolledCourses"]> {
  const result = await sanityFetch({
    query: getEnrolledCoursesQuery,
    params: { clerkId },
  });

  const data = result.data as GetEnrolledCoursesQueryResult;

  if (!data?.enrolledCourses) return [];

  return data.enrolledCourses;
}