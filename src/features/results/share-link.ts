/** copied: 주소를 복사했다. shared: 기기의 공유 창을 열었다. 아무것도 보내지 않고 닫아도 shared다. */
export type ShareOutcome = "copied" | "shared" | "failed";

/** 휴대폰에서는 기기의 공유 창을 열고, 컴퓨터에서는 주소를 복사한다. */
export async function shareLink(
  url: string,
  title: string,
): Promise<ShareOutcome> {
  if (usesShareSheet()) {
    try {
      await navigator.share({ title, url });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return "shared";
      }
      // 공유 창을 열지 못하면 주소라도 복사한다.
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    return "copied";
  } catch {
    return "failed";
  }
}

/** 컴퓨터의 공유 창은 주소를 복사하는 것보다 번거로워서 쓰지 않는다. */
function usesShareSheet(): boolean {
  return "share" in navigator && matchMedia("(pointer: coarse)").matches;
}
