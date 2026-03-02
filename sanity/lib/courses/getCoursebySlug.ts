import { defineQuery } from "groq";
import { sanityFetch } from "../live";
import type { GetCourseBySlugQueryResult } from "@/sanity.types";

const getCourseBySlugQuery = defineQuery(`
  *[_type == "course" && slug.current == $slug][0] {
    ...,
    "category": category->{...},
    "instructor": instructor->{...},
    "modules": modules[]-> {
      ...,
      "lessons": lessons[]-> {...}
    }
  }
`);

export default async function getCourseBySlug(
  slug: string
): Promise<GetCourseBySlugQueryResult> {
  const course = await sanityFetch({
    query: getCourseBySlugQuery,
    params: { slug },
  });

  return course.data;
}