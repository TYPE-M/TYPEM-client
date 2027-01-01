/** 배포한 주소. 검색 로봇과 링크 미리보기에는 전체 주소를 알려야 한다. 비어 있으면 모른다. */
export const SITE_URL = process.env.SITE_URL
  ? new URL(process.env.SITE_URL)
  : undefined;

/** /majors → https://배포한-주소/majors */
export function toFullUrl(path: string): string {
  return SITE_URL ? new URL(path, SITE_URL).href : path;
}
