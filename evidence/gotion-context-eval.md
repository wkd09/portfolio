# Gotion Agent — 멀티턴 문맥 비교 / Multi-turn context comparison

이 문서는 포트폴리오에 사용한 수치의 측정 범위를 기록한 요약입니다. 원본은 Gotion 저장소의 `docs/agent-context-live-eval.md`와 `docs/agent-context-live-eval.json`에 있으며, 이 포트폴리오에는 대화 원문이나 비공개 데이터를 복사하지 않았습니다. 원본 보고서에는 기준 코드 `be5324d`, 개선 코드 `c1eb066`이 기록되어 있습니다. 현재 Gotion 저장소의 공개 링크는 확인되지 않아 연결하지 않습니다.

This is a scope note for figures shown in the portfolio. The source report and per-case result are `docs/agent-context-live-eval.md` and `docs/agent-context-live-eval.json` in the Gotion repository. Conversation transcripts and private data were not copied here. The report records baseline commit `be5324d` and updated commit `c1eb066`. A public link to the Gotion repository could not be verified.

## 평가 방법 / Method

- 고정된 멀티턴 사례 15건을 개선 전·후 각각 한 번씩 실행했다. / Fifteen fixed multi-turn cases ran once before and once after the change.
- 같은 Agent 그래프, 규칙 Planner·Critic·Executor, 실제 LLM 답변 Tool을 사용했다. 답변 Tool에 전달한 대화 문맥만 바꿨다. / The same agent graph used a rule planner, critic, executor, and real LLM answer tool. The answer-tool context was the changed variable.
- 모델은 `gpt-4o-mini-2024-07-18`, temperature 0. 실제 DB 검색과 LLM Planner는 제외했다. / The model was `gpt-4o-mini-2024-07-18` at temperature 0. Live DB retrieval and LLM planning were excluded.
- 성공 여부는 사례별 필수 사실·형식 기준으로 저장된 최종 답변 원문을 검토해 판정했다. / Success was determined by reviewing saved final answers against required case-specific facts and formats.

## 결과 / Results

| 지표 / Metric | 개선 전 / Before | 개선 후 / After |
| --- | ---: | ---: |
| 최종 답변 기준 충족 / Answers meeting case criteria | 8/15 (53.3%) | 13/15 (86.7%) |
| 모델 보고 입력 토큰 / Model-reported input tokens | 17,577 | 9,551 |
| 입력+출력 토큰 / Input+output tokens | 20,469 | 12,453 |
| 답변 호출 추정 비용 / Estimated answer-call cost | $0.003921 | $0.002675 |
| 지연 p50 / Latency p50 | 1,596 ms | 1,225 ms |
| 지연 p95 / Latency p95 | 7,683 ms | 7,771 ms |

비용은 응답 사용량 중 입력·출력·캐시 토큰과 당시 보고서에 명시한 공개 모델 단가를 적용한 **답변 호출만의 추정값**이다. 실제 청구서나 전체 Agent/API 비용이 아니다. 캐시 사용량은 실행 순서 영향을 받는다. 15건 단일 실행으로 통계적 유의성이나 재현성을 주장하지 않는다. 개선 후에도 영어 답변 요청을 한국어로 처리한 사례와 저정보량 반복 문맥을 장황하게 출력한 사례가 실패했다.

Cost applies the published model prices cited by the source report to reported input, output, and cached tokens for the **answer call only**. It is not an invoice or total agent/API cost. Cache usage depends on execution order. A single run of 15 cases does not establish statistical significance or reproducibility. The improved system still failed an English-answer request and a low-information repeated-text case.
