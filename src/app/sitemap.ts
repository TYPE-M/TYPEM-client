import type { MetadataRoute } from "next";
import { loadMajors } from "@/features/majors/load-majors";
import { TRACKS } from "@/features/majors/tracks";
import { ROUTES } from "@/lib/routes";
import { toFullUrl } from "@/lib/site-url";

/** 검색에 나오면 좋은 화면의 주소. 전공을 불러오지 못하면 나머지만 알린다. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const majors = (await loadMajors()) ?? [];
  const paths = [
    ROUTES.home,
    ...TRACKS.map(ROUTES.majors),
    ...majors.flatMap(({ majorId }) => [
      ROUTES.major(majorId),
      ROUTES.roadmap(majorId),
    ]),
  ];
  return paths.map((path) => ({ url: toFullUrl(path) }));
}
