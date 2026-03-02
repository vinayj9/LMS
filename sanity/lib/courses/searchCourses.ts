import { defineQuery } from "groq";
import { sanityFetch } from "../live";
import type { SearchQueryResult } from "@/sanity.types";

const searchQuery = defineQuery(`
*[_type == "course" && (
  title match $term + "*" ||
  description match $term + "*" ||
  category->name match $term + "*"
)] {
  ...,
  "slug": slug.current,
  "category": category->{...},
  "instructor": instructor->{...}
}
`);

export async function searchCourses(
  term: string
): Promise<SearchQueryResult> {
  const result = await sanityFetch({
    query: searchQuery,
    params: { term },
  });

  const data = result.data as SearchQueryResult;

  return data ?? [];
}