import { Panel } from "@/components/ui/panel";
import { TRACK_TAGLINES } from "@/features/majors/tracks";
import type { Track } from "@/lib/api/types";
import type { Reason } from "./load-reason";

export function ResultReason({
  track,
  reason,
}: {
  track: Track;
  reason: Reason;
}) {
  return (
    <Panel>
      <p>{TRACK_TAGLINES[track]}</p>
      {typeof reason === "object" ? (
        <p>{reason.text}</p>
      ) : (
        <p className="text-body">
          {reason === "failed"
            ? "추천 이유를 불러오지 못했어요. 잠시 후 다시 열어 주세요."
            : "자세한 이유는 검사한 사람만 볼 수 있어요. 내 결과라면 로그인해 주세요."}
        </p>
      )}
    </Panel>
  );
}
