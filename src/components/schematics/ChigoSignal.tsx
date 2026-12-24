import type { Locale } from "@/lib/i18n";

export function ChigoSignal({ locale }: { locale: Locale }) {
  if (locale === "ko") {
    return (
      <svg className="schematic" viewBox="0 0 640 375" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="chi-go 음성 전사, 조건부 재인식 및 사용자 확인 경계 다이어그램">
        <defs>
          <marker id="cs-ko-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#20242A"/></marker>
          <marker id="cs-ko-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#365D7B"/></marker>
        </defs>
        <rect x="0" y="16" width="186" height="106" fill="none" stroke="#20242A" strokeWidth="1"/>
        <text x="14" y="38" fontSize="9" fontWeight="600" letterSpacing="0.4" fill="#66707B">01 / 전처리</text>
        <text x="14" y="60" fontSize="12" fontWeight="600" fill="#20242A">Silero VAD + Mel</text>
        <text x="14" y="82" fontSize="9.5" fill="#414A54">음성 구간 탐지 후</text>
        <text x="14" y="98" fontSize="9.5" fill="#414A54">Whisper Mel 특징 추출</text>
        <line x1="186" y1="69" x2="222" y2="69" stroke="#20242A" strokeWidth="1.3" markerEnd="url(#cs-ko-ink)"/>

        <rect x="226" y="16" width="194" height="106" fill="#F7F8FA" stroke="#20242A" strokeWidth="1"/>
        <rect x="226" y="16" width="194" height="3" fill="#365D7B"/>
        <text x="240" y="38" fontSize="9" fontWeight="600" letterSpacing="0.4" fill="#365D7B">02 / 1차 전사</text>
        <text x="240" y="60" fontSize="12" fontWeight="600" fill="#20242A">Encoder → Decoder</text>
        <text x="240" y="82" fontSize="9.5" fill="#414A54">음향 표현 인코딩 후</text>
        <text x="240" y="98" fontSize="9.5" fill="#414A54">1차 한국어 전사 생성</text>
        <line x1="420" y1="69" x2="456" y2="69" stroke="#20242A" strokeWidth="1.3" markerEnd="url(#cs-ko-ink)"/>

        <rect x="460" y="16" width="180" height="106" fill="none" stroke="#20242A" strokeWidth="1.2"/>
        <text x="474" y="38" fontSize="9" fontWeight="600" letterSpacing="0.4" fill="#66707B">확인</text>
        <text x="474" y="60" fontSize="12" fontWeight="600" fill="#20242A">명령·인자 검출?</text>
        <line x1="474" y1="74" x2="626" y2="74" stroke="#E1E4E8" strokeWidth="0.8"/>
        <text x="474" y="96" fontSize="9.5" fill="#414A54">미검출 시 조건부 재인식</text>

        <path d="M 550 122 L 550 182 L 424 182" fill="none" stroke="#365D7B" strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#cs-ko-red)"/>
        <text x="540" y="156" textAnchor="end" fontSize="9" fontWeight="600" fill="#365D7B">미검출 시 1회 분기</text>

        <rect x="0" y="150" width="420" height="72" fill="none" stroke="#365D7B" strokeWidth="1.2"/>
        <rect x="0" y="150" width="4" height="72" fill="#365D7B"/>
        <text x="16" y="172" fontSize="9" fontWeight="600" letterSpacing="0.3" fill="#365D7B">조건부 재인식 — 한국어 숫자 문맥 힌트</text>
        <text x="16" y="192" fontSize="10.5" fontWeight="600" fill="#20242A">동일 요청 내 Encoder 출력 재사용 → Decoder만 재실행</text>
        <text x="16" y="209" fontSize="9.2" fill="#414A54">중복 인코딩을 제거해 정확도 유지 + CPU 꼬리 지연(p95) 35.1% 단축</text>

        <line x1="320" y1="222" x2="320" y2="258" stroke="#20242A" strokeWidth="1.4" markerEnd="url(#cs-ko-ink)"/>

        <rect x="0" y="262" width="640" height="98" fill="#20242A"/>
        <text x="18" y="286" fontSize="9" fontWeight="600" letterSpacing="0.4" fill="#7BA3C2">03 / 안전 경계 — 사용자 확인 단계</text>
        <line x1="18" y1="296" x2="622" y2="296" stroke="#37404B" strokeWidth="0.8"/>
        <text x="18" y="320" fontSize="10.8" fontWeight="600" fill="#FFFFFF">허용 명령·인자 검증 + 보정 이력 보존</text>
        <text x="18" y="338" fontSize="9.2" fill="#CFD6DE">발음 보정 시 원문 텍스트와 보정 방법 함께 기록</text>
        <line x1="316" y1="306" x2="316" y2="346" stroke="#37404B" strokeWidth="1"/>
        <text x="336" y="320" fontSize="10.8" fontWeight="600" fill="#7BA3C2">타수 후보 반환 → 사용자 확인 단계</text>
        <text x="336" y="338" fontSize="9.2" fill="#CFD6DE">실제 경기 점수 확정은 앱의 별도 단계로 분리</text>
      </svg>
    );
  }

  return (
    <svg className="schematic" viewBox="0 0 640 375" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="chi-go VAD, Whisper, conditional retry, and confirmation boundary diagram">
      <defs>
        <marker id="cs-en-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#20242A"/></marker>
        <marker id="cs-en-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#365D7B"/></marker>
      </defs>
      <rect x="0" y="16" width="186" height="106" fill="none" stroke="#20242A" strokeWidth="1"/>
      <text x="14" y="38" fontSize="8.5" fontWeight="600" letterSpacing="1" fill="#66707B">01 / PREPROCESS</text>
      <text x="14" y="60" fontSize="12" fontWeight="600" fill="#20242A">Silero VAD + Mel</text>
      <text x="14" y="82" fontSize="9.5" fill="#414A54">Strip silence frames</text>
      <text x="14" y="98" fontSize="9.5" fill="#414A54">Extract Mel features</text>
      <line x1="186" y1="69" x2="222" y2="69" stroke="#20242A" strokeWidth="1.3" markerEnd="url(#cs-en-ink)"/>

      <rect x="226" y="16" width="194" height="106" fill="#F7F8FA" stroke="#20242A" strokeWidth="1"/>
      <rect x="226" y="16" width="194" height="3" fill="#365D7B"/>
      <text x="240" y="38" fontSize="8.5" fontWeight="600" letterSpacing="1" fill="#365D7B">02 / FIRST PASS</text>
      <text x="240" y="60" fontSize="12" fontWeight="600" fill="#20242A">Encoder → Decoder</text>
      <text x="240" y="82" fontSize="9.5" fill="#414A54">Encode acoustics</text>
      <text x="240" y="98" fontSize="9.5" fill="#414A54">Generate pass-1 transcript</text>
      <line x1="420" y1="69" x2="456" y2="69" stroke="#20242A" strokeWidth="1.3" markerEnd="url(#cs-en-ink)"/>

      <rect x="460" y="16" width="180" height="106" fill="none" stroke="#20242A" strokeWidth="1.2"/>
      <text x="474" y="38" fontSize="8.5" fontWeight="600" letterSpacing="1" fill="#66707B">CHECK</text>
      <text x="474" y="60" fontSize="12" fontWeight="600" fill="#20242A">Command Match?</text>
      <line x1="474" y1="74" x2="626" y2="74" stroke="#E1E4E8" strokeWidth="0.8"/>
      <text x="474" y="96" fontSize="9.5" fill="#414A54">Retry once only on miss</text>

      <path d="M 550 122 L 550 182 L 424 182" fill="none" stroke="#365D7B" strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#cs-en-red)"/>
      <text x="540" y="156" textAnchor="end" fontSize="9" fontWeight="600" fill="#365D7B">Branch once on miss</text>

      <rect x="0" y="150" width="420" height="72" fill="none" stroke="#365D7B" strokeWidth="1.2"/>
      <rect x="0" y="150" width="4" height="72" fill="#365D7B"/>
      <text x="16" y="172" fontSize="8.8" fontWeight="600" letterSpacing="1" fill="#365D7B">CONDITIONAL RETRY — KOREAN NUMERAL PROMPT</text>
      <text x="16" y="192" fontSize="10.5" fontWeight="600" fill="#20242A">Reuse in-request Encoder output → Re-run Decoder only</text>
      <text x="16" y="209" fontSize="9.2" fill="#414A54">Skips duplicate encoding: 31/37 intact · CPU p95 -35.1%</text>

      <line x1="320" y1="222" x2="320" y2="258" stroke="#20242A" strokeWidth="1.4" markerEnd="url(#cs-en-ink)"/>

      <rect x="0" y="262" width="640" height="98" fill="#20242A"/>
      <text x="18" y="286" fontSize="8.5" fontWeight="600" letterSpacing="1" fill="#7BA3C2">03 / SAFETY STEP — USER CONFIRMATION</text>
      <line x1="18" y1="296" x2="622" y2="296" stroke="#37404B" strokeWidth="0.8"/>
      <text x="18" y="320" fontSize="10.8" fontWeight="600" fill="#FFFFFF">Validate allowed commands + keep audit trail</text>
      <text x="18" y="338" fontSize="9.2" fill="#CFD6DE">Preserve raw transcript &amp; pronunciation correction log</text>
      <line x1="316" y1="306" x2="316" y2="346" stroke="#37404B" strokeWidth="1"/>
      <text x="336" y="320" fontSize="10.8" fontWeight="600" fill="#7BA3C2">Return candidate → User confirms</text>
      <text x="336" y="338" fontSize="9.2" fill="#CFD6DE">Final scorecard commit stays in the app layer</text>
    </svg>
  );
}
