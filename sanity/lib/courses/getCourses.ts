import { sanityFetch } from "../live";
import { defineQuery } from "groq";
import type { GetCoursesQueryResult } from "@/sanity.types";

const getCoursesQuery = defineQuery(`
*[_type == "course"] {
  ...,
  "slug": slug.current,
  "category": category->{...},
  "instructor": instructor->{...}
}
`);

export async function getCourses(): Promise<GetCoursesQueryResult> {
  const result = await sanityFetch({
    query: getCoursesQuery,
  });

  return result.data as GetCoursesQueryResult;
}