import { Faq } from "@/components/ui/faq";

export function HomeFaq() {
  return (
    <section aria-label="자주 묻는 질문">
      <Faq question="검사 방법" defaultOpen>
        본인이 평소 선호하는 활동에 가장 가까운 버튼을 눌러주세요.
      </Faq>
      <Faq question="전공 설명">
        각 전공은 개발 실무 중심의 &lsquo;일반 전공&rsquo;과 전문 기술 대회
        중심의 &lsquo;기능반&rsquo;으로 나뉩니다. 성향을 분석한 후 세부 분석을
        통해 본인에게 가장 잘 맞는 전공을 찾아보세요!
      </Faq>
    </section>
  );
}
