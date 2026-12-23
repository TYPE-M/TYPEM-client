/** 서버는 시간대 없이 한국 시간을 준다. Date로 바꾸면 날짜가 밀릴 수 있어서 글자만 바꾼다. */
export function formatDate(createdAt: string) {
  return createdAt.slice(0, 10).replaceAll("-", ".");
}
