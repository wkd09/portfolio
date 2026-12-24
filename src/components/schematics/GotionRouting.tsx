import type { Locale } from "@/lib/i18n";

export function GotionRouting({ locale }: { locale: Locale }) {
  if (locale === "ko") {
    return (
      <svg className="schematic" viewBox="0 0 980 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="도구 라우팅 및 2단계 실행 전 검증 흐름도">
        <defs>
          <marker id="gr-ko-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#20242A"/></marker>
          <marker id="gr-ko-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#365D7B"/></marker>
        </defs>
        <text x="0" y="16" fontSize="9.5" fontWeight="600" letterSpacing="0.4" fill="#66707B">1단계 · 허용 도구 제한</text>
        <line x1="0" y1="24" x2="310" y2="24" stroke="#C8CED6" strokeWidth="1"/>
        <text x="334" y="16" fontSize="9.5" fontWeight="600" letterSpacing="0.4" fill="#365D7B">2단계 · 계획 및 실행 전 2중 검증</text>
        <line x1="334" y1="24" x2="736" y2="24" stroke="#365D7B" strokeWidth="1.2"/>
        <text x="760" y="16" fontSize="9.5" fontWeight="600" letterSpacing="0.4" fill="#20242A">3단계 · 검증 후 실행</text>
        <line x1="760" y1="24" x2="980" y2="24" stroke="#20242A" strokeWidth="1.2"/>

        <rect x="0" y="44" width="90" height="148" fill="none" stroke="#20242A" strokeWidth="1"/>
        <text x="12" y="68" fontSize="8.5" fontWeight="600" fill="#66707B">01</text>
        <text x="12" y="90" fontSize="12" fontWeight="600" fill="#20242A">Route</text>
        <text x="12" y="114" fontSize="9.5" fill="#414A54">요청 의도</text>
        <text x="12" y="129" fontSize="9.5" fill="#414A54">분류</text>
        <line x1="90" y1="118" x2="108" y2="118" stroke="#20242A" strokeWidth="1.2" markerEnd="url(#gr-ko-ink)"/>

        <rect x="110" y="44" width="94" height="148" fill="none" stroke="#20242A" strokeWidth="1"/>
        <text x="122" y="68" fontSize="8.5" fontWeight="600" fill="#66707B">02</text>
        <text x="122" y="90" fontSize="12" fontWeight="600" fill="#20242A">Policy</text>
        <text x="122" y="114" fontSize="9.5" fill="#414A54">허용 도구</text>
        <text x="122" y="129" fontSize="9.5" fill="#414A54">범위 결정</text>
        <line x1="204" y1="118" x2="220" y2="118" stroke="#20242A" strokeWidth="1.2" markerEnd="url(#gr-ko-ink)"/>

        <rect x="222" y="44" width="88" height="148" fill="#F7F8FA" stroke="#20242A" strokeWidth="1"/>
        <text x="234" y="68" fontSize="8.5" fontWeight="600" fill="#66707B">03</text>
        <text x="234" y="90" fontSize="11.5" fontWeight="600" fill="#20242A">Registry</text>
        <text x="234" y="114" fontSize="9.5" fill="#414A54">선별된</text>
        <text x="234" y="129" fontSize="9.5" fill="#414A54">스키마만</text>
        <text x="234" y="144" fontSize="9.5" fill="#414A54">노출</text>
        <line x1="310" y1="118" x2="332" y2="118" stroke="#365D7B" strokeWidth="1.4" markerEnd="url(#gr-ko-red)"/>

        <rect x="334" y="44" width="118" height="148" fill="none" stroke="#20242A" strokeWidth="1"/>
        <text x="346" y="68" fontSize="8.5" fontWeight="600" fill="#66707B">04</text>
        <text x="346" y="90" fontSize="12" fontWeight="600" fill="#20242A">Planner</text>
        <text x="346" y="114" fontSize="9.5" fill="#414A54">허용 도구와</text>
        <text x="346" y="129" fontSize="9.5" fill="#414A54">조립 문맥으로</text>
        <text x="346" y="144" fontSize="9.5" fill="#414A54">실행 순서 생성</text>
        <line x1="452" y1="118" x2="472" y2="118" stroke="#365D7B" strokeWidth="1.4" markerEnd="url(#gr-ko-red)"/>

        <rect x="474" y="44" width="124" height="148" fill="none" stroke="#365D7B" strokeWidth="1.2"/>
        <rect x="474" y="44" width="124" height="3" fill="#365D7B"/>
        <text x="486" y="68" fontSize="8.5" fontWeight="600" fill="#365D7B">05 · 코드 검사</text>
        <text x="486" y="90" fontSize="12" fontWeight="600" fill="#20242A">Validator</text>
        <text x="486" y="114" fontSize="9.5" fill="#414A54">허용 목록</text>
        <text x="486" y="129" fontSize="9.5" fill="#414A54">필수 인자</text>
        <text x="486" y="144" fontSize="9.5" fill="#414A54">단계 참조 검사</text>
        <line x1="598" y1="118" x2="616" y2="118" stroke="#365D7B" strokeWidth="1.4" markerEnd="url(#gr-ko-red)"/>

        <rect x="618" y="44" width="118" height="148" fill="none" stroke="#365D7B" strokeWidth="1.2"/>
        <rect x="618" y="44" width="118" height="3" fill="#365D7B"/>
        <text x="630" y="68" fontSize="8.5" fontWeight="600" fill="#365D7B">06 · 의도 검토</text>
        <text x="630" y="90" fontSize="12" fontWeight="600" fill="#20242A">Critic</text>
        <text x="630" y="114" fontSize="9.5" fill="#414A54">현재 의도와</text>
        <text x="630" y="129" fontSize="9.5" fill="#414A54">도구 순서의</text>
        <text x="630" y="144" fontSize="9.5" fill="#414A54">정합성 검토</text>
        <line x1="736" y1="118" x2="758" y2="118" stroke="#20242A" strokeWidth="1.4" markerEnd="url(#gr-ko-ink)"/>

        <rect x="760" y="44" width="220" height="148" fill="#20242A"/>
        <text x="776" y="68" fontSize="8.5" fontWeight="600" fill="#7BA3C2">07 · 검증 통과 실행</text>
        <text x="776" y="92" fontSize="13" fontWeight="600" fill="#FFFFFF">Executor → Result Validator</text>
        <line x1="776" y1="106" x2="964" y2="106" stroke="#37404B" strokeWidth="0.8"/>
        <text x="776" y="128" fontSize="10" fill="#CFD6DE">• 검증 통과 계획만 실제 도구 호출</text>
        <text x="776" y="148" fontSize="10" fill="#CFD6DE">• 실행 결과 확인 후 최종 응답 반환</text>

        <line x1="474" y1="214" x2="736" y2="214" stroke="#365D7B" strokeWidth="0.9"/>
        <text x="605" y="232" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#365D7B">검증 게이트 미통과 시 도구 실행 차단</text>
      </svg>
    );
  }

  return (
    <svg className="schematic" viewBox="0 0 980 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tool routing and dual pre-execution verification gate">
      <defs>
        <marker id="gr-en-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#20242A"/></marker>
        <marker id="gr-en-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#365D7B"/></marker>
      </defs>
      <text x="0" y="16" fontSize="9" fontWeight="600" letterSpacing="1" fill="#66707B">STEP 1 · LIMIT TOOLS FIRST</text>
      <line x1="0" y1="24" x2="310" y2="24" stroke="#C8CED6" strokeWidth="1"/>
      <text x="334" y="16" fontSize="9" fontWeight="600" letterSpacing="1" fill="#365D7B">STEP 2 · PLAN &amp; 2-STEP CHECK</text>
      <line x1="334" y1="24" x2="736" y2="24" stroke="#365D7B" strokeWidth="1.2"/>
      <text x="760" y="16" fontSize="9" fontWeight="600" letterSpacing="1" fill="#20242A">STEP 3 · RUN TOOLS</text>
      <line x1="760" y1="24" x2="980" y2="24" stroke="#20242A" strokeWidth="1.2"/>

      <rect x="0" y="44" width="90" height="148" fill="none" stroke="#20242A" strokeWidth="1"/>
      <text x="12" y="68" fontSize="8.5" fontWeight="600" fill="#66707B">01</text>
      <text x="12" y="90" fontSize="12" fontWeight="600" fill="#20242A">Route</text>
      <text x="12" y="114" fontSize="9.5" fill="#414A54">Classify</text>
      <text x="12" y="129" fontSize="9.5" fill="#414A54">intent</text>
      <line x1="90" y1="118" x2="108" y2="118" stroke="#20242A" strokeWidth="1.2" markerEnd="url(#gr-en-ink)"/>

      <rect x="110" y="44" width="94" height="148" fill="none" stroke="#20242A" strokeWidth="1"/>
      <text x="122" y="68" fontSize="8.5" fontWeight="600" fill="#66707B">02</text>
      <text x="122" y="90" fontSize="12" fontWeight="600" fill="#20242A">Policy</text>
      <text x="122" y="114" fontSize="9.5" fill="#414A54">Allowed</text>
      <text x="122" y="129" fontSize="9.5" fill="#414A54">tool scope</text>
      <line x1="204" y1="118" x2="220" y2="118" stroke="#20242A" strokeWidth="1.2" markerEnd="url(#gr-en-ink)"/>

      <rect x="222" y="44" width="88" height="148" fill="#F7F8FA" stroke="#20242A" strokeWidth="1"/>
      <text x="234" y="68" fontSize="8.5" fontWeight="600" fill="#66707B">03</text>
      <text x="234" y="90" fontSize="11.5" fontWeight="600" fill="#20242A">Registry</text>
      <text x="234" y="114" fontSize="9.5" fill="#414A54">Expose</text>
      <text x="234" y="129" fontSize="9.5" fill="#414A54">filtered</text>
      <text x="234" y="144" fontSize="9.5" fill="#414A54">schemas</text>
      <line x1="310" y1="118" x2="332" y2="118" stroke="#365D7B" strokeWidth="1.4" markerEnd="url(#gr-en-red)"/>

      <rect x="334" y="44" width="118" height="148" fill="none" stroke="#20242A" strokeWidth="1"/>
      <text x="346" y="68" fontSize="8.5" fontWeight="600" fill="#66707B">04</text>
      <text x="346" y="90" fontSize="12" fontWeight="600" fill="#20242A">Planner</text>
      <text x="346" y="114" fontSize="9.5" fill="#414A54">Build plan</text>
      <text x="346" y="129" fontSize="9.5" fill="#414A54">with filtered</text>
      <text x="346" y="144" fontSize="9.5" fill="#414A54">tools + ctx</text>
      <line x1="452" y1="118" x2="472" y2="118" stroke="#365D7B" strokeWidth="1.4" markerEnd="url(#gr-en-red)"/>

      <rect x="474" y="44" width="124" height="148" fill="none" stroke="#365D7B" strokeWidth="1.2"/>
      <rect x="474" y="44" width="124" height="3" fill="#365D7B"/>
      <text x="486" y="68" fontSize="8.5" fontWeight="600" fill="#365D7B">05 · CODE</text>
      <text x="486" y="90" fontSize="12" fontWeight="600" fill="#20242A">Validator</text>
      <text x="486" y="114" fontSize="9.5" fill="#414A54">Allow-list</text>
      <text x="486" y="129" fontSize="9.5" fill="#414A54">Required args</text>
      <text x="486" y="144" fontSize="9.5" fill="#414A54">Step references</text>
      <line x1="598" y1="118" x2="616" y2="118" stroke="#365D7B" strokeWidth="1.4" markerEnd="url(#gr-en-red)"/>

      <rect x="618" y="44" width="118" height="148" fill="none" stroke="#365D7B" strokeWidth="1.2"/>
      <rect x="618" y="44" width="118" height="3" fill="#365D7B"/>
      <text x="630" y="68" fontSize="8.5" fontWeight="600" fill="#365D7B">06 · INTENT</text>
      <text x="630" y="90" fontSize="12" fontWeight="600" fill="#20242A">Critic</text>
      <text x="630" y="114" fontSize="9.5" fill="#414A54">Verify intent</text>
      <text x="630" y="129" fontSize="9.5" fill="#414A54">&amp; tool order</text>
      <text x="630" y="144" fontSize="9.5" fill="#414A54">alignment</text>
      <line x1="736" y1="118" x2="758" y2="118" stroke="#20242A" strokeWidth="1.4" markerEnd="url(#gr-en-ink)"/>

      <rect x="760" y="44" width="220" height="148" fill="#20242A"/>
      <text x="776" y="68" fontSize="8.5" fontWeight="600" fill="#7BA3C2">07 · VERIFIED RUN</text>
      <text x="776" y="92" fontSize="13" fontWeight="600" fill="#FFFFFF">Executor → Result Validator</text>
      <line x1="776" y1="106" x2="964" y2="106" stroke="#37404B" strokeWidth="0.8"/>
      <text x="776" y="128" fontSize="10" fill="#CFD6DE">• Invoke tools only after both pass</text>
      <text x="776" y="148" fontSize="10" fill="#CFD6DE">• Validate output before replying</text>

      <line x1="474" y1="214" x2="736" y2="214" stroke="#365D7B" strokeWidth="0.9"/>
      <text x="605" y="232" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#365D7B">Blocks tool execution if either gate fails</text>
    </svg>
  );
}
