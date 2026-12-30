import { Faq } from "@/components/ui/faq";

export function ResultFaq() {
  return (
    <>
      <Faq question="1순위와 2순위 점수가 비슷하면 어떻게 하나요?" defaultOpen>
        점수 차이가 크지 않다면, 해당 전공들도 함께 고려해보세요.
      </Faq>
      <Faq question="TYPE:M은 어떤 서비스인가요?">
        성향 검사와 전공 탐색을 통해 자신에게 맞는 전공을 알아보고 학습 로드맵을
        살펴볼 수 있는 서비스예요.
      </Faq>
      <Faq question="로그인 없이 검사를 시작할 수 있나요?">
        네, 로그인하지 않아도 검사할 수 있어요. 학교 계정으로 로그인하면 검사
        결과와 로드맵 기록이 저장돼요.
      </Faq>
      <Faq question="검사 뒤에는 무엇을 볼 수 있나요?">
        성향과 전공 추천 결과, 전공 정보와 학습 로드맵을 확인할 수 있어요.
      </Faq>
    </>
  );
}
