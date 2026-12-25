// 프리텐다드의 글자 너비를 글자 크기로 나눈 값. 줄이 넘치지 않도록 조금 넓게 잡는다.
const WIDE = 0.9;
const NARROW = 0.6;
const SPACE = 0.25;
/** 띄어쓰기가 없는 긴 글은 줄이 바뀌지 않아서 이만큼마다 나눈다. */
const MAX_WORD = 30;

export type Paragraph = { text: string; lines: number };

/**
 * 글을 문단으로 나누고, 모두 합쳐 maxLines줄을 넘지 않도록 문단마다 쓸 줄 수를 정한다.
 * ImageResponse는 글이 몇 줄이 될지 미리 알려주지 않아서 글자 너비로 어림한다.
 * @param width 한 줄의 너비를 글자 크기로 나눈 값
 */
export function fitLines(
  text: string,
  { width, maxLines }: { width: number; maxLines: number },
): Paragraph[] {
  const paragraphs = text.split(/\r?\n/);
  const fitted: Paragraph[] = [];
  let left = maxLines;
  for (const [index, paragraph] of paragraphs.entries()) {
    const words = splitWords(paragraph);
    const lines = Math.min(countLines(words, width), left);
    left -= lines;
    const cut = left === 0 && index < paragraphs.length - 1;
    fitted.push({ text: words.join(" ") + (cut ? "…" : ""), lines });
    if (left === 0) break;
  }
  return fitted;
}

function splitWords(paragraph: string): string[] {
  return paragraph
    .split(/\s+/)
    .flatMap((word) => word.match(new RegExp(`.{1,${MAX_WORD}}`, "gu")) ?? []);
}

/** 빈 줄도 한 줄을 차지한다. */
function countLines(words: string[], width: number): number {
  let lines = 1;
  let used = 0;
  for (const word of words) {
    const length = measure(word);
    if (used > 0 && used + SPACE + length > width) {
      lines += 1;
      used = length;
    } else {
      used += (used > 0 ? SPACE : 0) + length;
    }
  }
  return lines;
}

function measure(word: string): number {
  return [...word].reduce(
    (sum, letter) => sum + (letter > "\u007f" ? WIDE : NARROW),
    0,
  );
}
