import { afterEach, describe, expect, it, vi } from "vitest";
import { shareLink } from "./share-link";

const URL = "https://typem.test/share/1";
const share = vi.fn<(data: ShareData) => Promise<void>>();
const writeText = vi.fn<(text: string) => Promise<void>>();

function useDevice({ touch, sheet }: { touch: boolean; sheet: boolean }) {
  vi.stubGlobal("matchMedia", () => ({ matches: touch }));
  vi.stubGlobal("navigator", {
    clipboard: { writeText },
    ...(sheet && { share }),
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
  share.mockReset();
  writeText.mockReset();
});

describe("휴대폰", () => {
  it("공유 창을 열고 주소는 복사하지 않는다", async () => {
    useDevice({ touch: true, sheet: true });
    share.mockResolvedValue();

    await expect(shareLink(URL, "내 전공")).resolves.toBe("shared");
    expect(share).toHaveBeenCalledWith({ title: "내 전공", url: URL });
    expect(writeText).not.toHaveBeenCalled();
  });

  it("공유 창을 그냥 닫으면 주소를 복사하지 않는다", async () => {
    useDevice({ touch: true, sheet: true });
    share.mockRejectedValue(new DOMException("닫음", "AbortError"));

    await expect(shareLink(URL, "내 전공")).resolves.toBe("shared");
    expect(writeText).not.toHaveBeenCalled();
  });

  it("공유 창을 열지 못하면 주소를 복사한다", async () => {
    useDevice({ touch: true, sheet: true });
    share.mockRejectedValue(new DOMException("막힘", "NotAllowedError"));

    await expect(shareLink(URL, "내 전공")).resolves.toBe("copied");
    expect(writeText).toHaveBeenCalledWith(URL);
  });

  it("공유 창이 없는 브라우저에서는 주소를 복사한다", async () => {
    useDevice({ touch: true, sheet: false });

    await expect(shareLink(URL, "내 전공")).resolves.toBe("copied");
  });
});

describe("컴퓨터", () => {
  it("공유 창이 있어도 주소를 복사한다", async () => {
    useDevice({ touch: false, sheet: true });

    await expect(shareLink(URL, "내 전공")).resolves.toBe("copied");
    expect(share).not.toHaveBeenCalled();
  });

  it("복사를 막아 둔 브라우저면 실패를 알린다", async () => {
    useDevice({ touch: false, sheet: false });
    writeText.mockRejectedValue(new DOMException("막힘", "NotAllowedError"));

    await expect(shareLink(URL, "내 전공")).resolves.toBe("failed");
  });
});
