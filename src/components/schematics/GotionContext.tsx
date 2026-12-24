import type { Locale } from "@/lib/i18n";

export function GotionContext({ locale }: { locale: Locale }) {
  if (locale === "ko") {
    return (
      <svg className="schematic" viewBox="0 0 640 385" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gotion Agent 문맥 조립 전후 비교 다이어그램">
        <defs>
          <marker id="gc-ko-gray" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#66707B"/></marker>
          <marker id="gc-ko-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#20242A"/></marker>
          <marker id="gc-ko-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#365D7B"/></marker>
        </defs>
        <text x="0" y="18" fontSize="9.5" fontWeight="600" letterSpacing="0.4" fill="#66707B">개선 전 — 최근 8턴 단순 절단</text>
        <line x1="0" y1="26" x2="640" y2="26" stroke="#E1E4E8" strokeWidth="0.8"/>
        <rect x="0" y="42" width="160" height="44" fill="none" stroke="#C8CED6" strokeWidth="1"/>
        <text x="12" y="61" fontSize="10.5" fontWeight="600" fill="#414A54">세션 대화 이력</text>
        <text x="12" y="76" fontSize="9" fill="#66707B">전체 발화 + 도구 결과</text>
        <line x1="160" y1="64" x2="196" y2="64" stroke="#66707B" strokeWidth="1" markerEnd="url(#gc-ko-gray)"/>
        <rect x="200" y="42" width="212" height="44" fill="#F7F8FA" stroke="#C8CED6" strokeWidth="1" strokeDasharray="3 3"/>
        <text x="212" y="61" fontSize="10.5" fontWeight="600" fill="#414A54">최근 8개 단순 절단</text>
        <text x="212" y="76" fontSize="9" fill="#66707B">퀴즈 result 필드 누락 · 문항 유실</text>
        <line x1="412" y1="64" x2="448" y2="64" stroke="#66707B" strokeWidth="1" markerEnd="url(#gc-ko-gray)"/>
        <rect x="452" y="42" width="188" height="44" fill="none" stroke="#C8CED6" strokeWidth="1"/>
        <text x="464" y="61" fontSize="10.5" fontWeight="600" fill="#66707B">기준 충족 8 / 15</text>
        <text x="464" y="76" fontSize="9" fill="#66707B">53.3% · 입력 17,577 tok</text>

        <text x="0" y="132" fontSize="9.5" fontWeight="600" letterSpacing="0.4" fill="#365D7B">개선 후 — 문맥 관리 (3단계 예산 조립)</text>
        <line x1="0" y1="140" x2="640" y2="140" stroke="#20242A" strokeWidth="1.2"/>

        <rect x="0" y="158" width="194" height="206" fill="none" stroke="#20242A" strokeWidth="1"/>
        <rect x="0" y="158" width="194" height="3" fill="#365D7B"/>
        <text x="14" y="182" fontSize="9" fontWeight="600" letterSpacing="0.4" fill="#365D7B">01 / 발화 선별</text>
        <text x="14" y="202" fontSize="12" fontWeight="600" fill="#20242A">현재 질문 + 세션 이력</text>
        <line x1="14" y1="214" x2="180" y2="214" stroke="#E1E4E8" strokeWidth="0.8"/>
        <text x="14" y="236" fontSize="10" fill="#414A54">— 최신 발화 우선 확보</text>
        <text x="14" y="258" fontSize="10" fill="#414A54">— 동일 세션 최대 200건 후보</text>
        <text x="14" y="280" fontSize="10" fill="#414A54">— 질문 단어 · 대화·퀴즈 참조</text>
        <text x="24" y="296" fontSize="10" fill="#414A54">규칙으로 관련 발화 선별</text>
        <line x1="14" y1="322" x2="180" y2="322" stroke="#E1E4E8" strokeWidth="0.8"/>
        <text x="14" y="344" fontSize="9.5" fontWeight="600" fill="#20242A">→ 퀴즈 result 필드 복구</text>
        <line x1="194" y1="261" x2="220" y2="261" stroke="#365D7B" strokeWidth="1.4" markerEnd="url(#gc-ko-red)"/>

        <rect x="224" y="158" width="196" height="206" fill="none" stroke="#20242A" strokeWidth="1"/>
        <rect x="224" y="158" width="196" height="3" fill="#20242A"/>
        <text x="238" y="182" fontSize="9" fontWeight="600" letterSpacing="0.4" fill="#66707B">02 / 예산 분리</text>
        <text x="238" y="202" fontSize="12" fontWeight="600" fill="#20242A">정보 유형별 예산 분리</text>
        <line x1="238" y1="214" x2="406" y2="214" stroke="#E1E4E8" strokeWidth="0.8"/>
        <rect x="238" y="228" width="168" height="46" fill="#F7F8FA"/>
        <line x1="238" y1="228" x2="238" y2="274" stroke="#365D7B" strokeWidth="2.5"/>
        <text x="248" y="247" fontSize="10" fontWeight="600" fill="#20242A">대화 이력 · 2,000 tok</text>
        <text x="248" y="263" fontSize="9.2" fill="#414A54">사용자 조건 · 퀴즈 문항 보존</text>
        <rect x="238" y="284" width="168" height="46" fill="#F7F8FA"/>
        <line x1="238" y1="284" x2="238" y2="330" stroke="#20242A" strokeWidth="2.5"/>
        <text x="248" y="303" fontSize="10" fontWeight="600" fill="#20242A">도구 결과 · 1,600 tok</text>
        <text x="248" y="319" fontSize="9.2" fill="#414A54">장문 검색 결과 핵심 압축</text>
        <line x1="420" y1="261" x2="446" y2="261" stroke="#20242A" strokeWidth="1.4" markerEnd="url(#gc-ko-ink)"/>

        <rect x="450" y="158" width="190" height="206" fill="#20242A"/>
        <text x="464" y="182" fontSize="9" fontWeight="600" letterSpacing="0.4" fill="#7BA3C2">03 / 문맥 공유</text>
        <text x="464" y="202" fontSize="12" fontWeight="600" fill="#FFFFFF">판단·답변 일관성</text>
        <line x1="464" y1="214" x2="626" y2="214" stroke="#37404B" strokeWidth="0.8"/>
        <rect x="464" y="230" width="162" height="36" fill="none" stroke="#4A5563" strokeWidth="1"/>
        <text x="545" y="252" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#FFFFFF">계획 수립 (Planner)</text>
        <rect x="464" y="276" width="162" height="36" fill="#365D7B"/>
        <text x="545" y="298" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#FFFFFF">답변 생성 (Answer)</text>
        <text x="464" y="340" fontSize="10.5" fontWeight="600" fill="#FFFFFF">충족 13 / 15 (86.7%)</text>
        <text x="464" y="355" fontSize="9" fill="#CFD6DE">입력 토큰 -45.7% 절감</text>
      </svg>
    );
  }

  return (
    <svg className="schematic" viewBox="0 0 640 385" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gotion Agent before and after context assembly diagram">
      <defs>
        <marker id="gc-en-gray" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#66707B"/></marker>
        <marker id="gc-en-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#20242A"/></marker>
        <marker id="gc-en-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#365D7B"/></marker>
      </defs>
      <text x="0" y="18" fontSize="9.5" fontWeight="600" letterSpacing="1" fill="#66707B">BEFORE — LAST 8 MESSAGES ONLY</text>
      <line x1="0" y1="26" x2="640" y2="26" stroke="#E1E4E8" strokeWidth="0.8"/>
      <rect x="0" y="42" width="160" height="44" fill="none" stroke="#C8CED6" strokeWidth="1"/>
      <text x="12" y="61" fontSize="10.5" fontWeight="600" fill="#414A54">Chat History</text>
      <text x="12" y="76" fontSize="9" fill="#66707B">All messages + tool results</text>
      <line x1="160" y1="64" x2="196" y2="64" stroke="#66707B" strokeWidth="1" markerEnd="url(#gc-en-gray)"/>
      <rect x="200" y="42" width="212" height="44" fill="#F7F8FA" stroke="#C8CED6" strokeWidth="1" strokeDasharray="3 3"/>
      <text x="212" y="61" fontSize="10.5" fontWeight="600" fill="#414A54">Cut to Last 8 × 1,000 Chars</text>
      <text x="212" y="76" fontSize="9" fill="#66707B">Drops quiz result · loses rules</text>
      <line x1="412" y1="64" x2="448" y2="64" stroke="#66707B" strokeWidth="1" markerEnd="url(#gc-en-gray)"/>
      <rect x="452" y="42" width="188" height="44" fill="none" stroke="#C8CED6" strokeWidth="1"/>
      <text x="464" y="61" fontSize="10.5" fontWeight="600" fill="#66707B">Pass 8 / 15</text>
      <text x="464" y="76" fontSize="9" fill="#66707B">53.3% · 17,577 input tok</text>

      <text x="0" y="132" fontSize="9.5" fontWeight="600" letterSpacing="1" fill="#365D7B">AFTER — CONTEXT MANAGER (3-STEP CONTEXT BUILDER)</text>
      <line x1="0" y1="140" x2="640" y2="140" stroke="#20242A" strokeWidth="1.2"/>

      <rect x="0" y="158" width="194" height="206" fill="none" stroke="#20242A" strokeWidth="1"/>
      <rect x="0" y="158" width="194" height="3" fill="#365D7B"/>
      <text x="14" y="182" fontSize="9" fontWeight="600" letterSpacing="1" fill="#365D7B">01 / PICK MESSAGES</text>
      <text x="14" y="202" fontSize="12" fontWeight="600" fill="#20242A">Question + History</text>
      <line x1="14" y1="214" x2="180" y2="214" stroke="#E1E4E8" strokeWidth="0.8"/>
      <text x="14" y="236" fontSize="10" fill="#414A54">— Keep latest turns first</text>
      <text x="14" y="258" fontSize="10" fill="#414A54">— Scan up to 200 messages</text>
      <text x="14" y="280" fontSize="10" fill="#414A54">— Match keywords, chat &amp; quiz</text>
      <text x="24" y="296" fontSize="10" fill="#414A54">references with simple rules</text>
      <line x1="14" y1="322" x2="180" y2="322" stroke="#E1E4E8" strokeWidth="0.8"/>
      <text x="14" y="344" fontSize="9.5" fontWeight="600" fill="#20242A">→ Quiz result kept</text>
      <line x1="194" y1="261" x2="220" y2="261" stroke="#365D7B" strokeWidth="1.4" markerEnd="url(#gc-en-red)"/>

      <rect x="224" y="158" width="196" height="206" fill="none" stroke="#20242A" strokeWidth="1"/>
      <rect x="224" y="158" width="196" height="3" fill="#20242A"/>
      <text x="238" y="182" fontSize="9" fontWeight="600" letterSpacing="1" fill="#66707B">02 / SPLIT LIMITS</text>
      <text x="238" y="202" fontSize="12" fontWeight="600" fill="#20242A">Separate Token Limits</text>
      <line x1="238" y1="214" x2="406" y2="214" stroke="#E1E4E8" strokeWidth="0.8"/>
      <rect x="238" y="228" width="168" height="46" fill="#F7F8FA"/>
      <line x1="238" y1="228" x2="238" y2="274" stroke="#365D7B" strokeWidth="2.5"/>
      <text x="248" y="247" fontSize="10" fontWeight="600" fill="#20242A">Chat History · 2,000 tok</text>
      <text x="248" y="263" fontSize="9.2" fill="#414A54">Keep user rules &amp; quizzes</text>
      <rect x="238" y="284" width="168" height="46" fill="#F7F8FA"/>
      <line x1="238" y1="284" x2="238" y2="330" stroke="#20242A" strokeWidth="2.5"/>
      <text x="248" y="303" fontSize="10" fontWeight="600" fill="#20242A">Tool Output · 1,600 tok</text>
      <text x="248" y="319" fontSize="9.2" fill="#414A54">Shorten long search results</text>
      <line x1="420" y1="261" x2="446" y2="261" stroke="#20242A" strokeWidth="1.4" markerEnd="url(#gc-en-ink)"/>

      <rect x="450" y="158" width="190" height="206" fill="#20242A"/>
      <text x="464" y="182" fontSize="9" fontWeight="600" letterSpacing="1" fill="#7BA3C2">03 / SHARED CONTEXT</text>
      <text x="464" y="202" fontSize="12" fontWeight="600" fill="#FFFFFF">Same View for Both</text>
      <line x1="464" y1="214" x2="626" y2="214" stroke="#37404B" strokeWidth="0.8"/>
      <rect x="464" y="230" width="162" height="36" fill="none" stroke="#4A5563" strokeWidth="1"/>
      <text x="545" y="252" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#FFFFFF">Planner</text>
      <rect x="464" y="276" width="162" height="36" fill="#365D7B"/>
      <text x="545" y="298" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#FFFFFF">Answer Tool</text>
      <text x="464" y="340" fontSize="10.5" fontWeight="600" fill="#FFFFFF">Pass 13 / 15 (86.7%)</text>
      <text x="464" y="355" fontSize="9" fill="#CFD6DE">Input tokens -45.7%</text>
    </svg>
  );
}
