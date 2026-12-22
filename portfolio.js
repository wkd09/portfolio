/* Swiss Editorial Portfolio — Single source driving KO and EN entry points with hash routing. */
(() => {
  const lang = document.body.dataset.lang === 'en' ? 'en' : 'ko';
  const en = lang === 'en';
  const page = en ? 'en.html' : 'generated-page.html';
  const projectOrder = ['gotion', 'folio', 'chigo'];

  /* ==================== INLINE TECHNICAL SVG SCHEMATICS (UNIQUE MARKER IDS) ==================== */
  const svgs = {
    ko: {
      gotionContext: `<svg class="schematic" viewBox="0 0 640 385" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gotion Agent 문맥 조립 전후 비교 다이어그램">
        <defs>
          <marker id="gc-ko-gray" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#7C7972"/></marker>
          <marker id="gc-ko-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
          <marker id="gc-ko-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
        </defs>
        <text x="0" y="18" font-size="9.5" font-weight="600" letter-spacing="1.2" fill="#7C7972">BEFORE — FIXED 8-TURN WINDOW</text>
        <line x1="0" y1="26" x2="640" y2="26" stroke="#D6D3CB" stroke-width="0.8"/>
        <rect x="0" y="42" width="160" height="44" fill="none" stroke="#B5B1A8" stroke-width="1"/>
        <text x="12" y="61" font-size="10.5" font-weight="600" fill="#4A4A46">세션 대화 이력</text>
        <text x="12" y="76" font-size="9" fill="#7C7972">전체 발화 + 도구 결과</text>
        <line x1="160" y1="64" x2="196" y2="64" stroke="#7C7972" stroke-width="1" marker-end="url(#gc-ko-gray)"/>
        <rect x="200" y="42" width="212" height="44" fill="#ECEAE3" stroke="#B5B1A8" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="212" y="61" font-size="10.5" font-weight="600" fill="#4A4A46">최근 8개 단순 절단</text>
        <text x="212" y="76" font-size="9" fill="#7C7972">퀴즈 result 필드 누락 · 문항 유실</text>
        <line x1="412" y1="64" x2="448" y2="64" stroke="#7C7972" stroke-width="1" marker-end="url(#gc-ko-gray)"/>
        <rect x="452" y="42" width="188" height="44" fill="none" stroke="#B5B1A8" stroke-width="1"/>
        <text x="464" y="61" font-size="10.5" font-weight="600" fill="#7C7972">기준 충족 8 / 15</text>
        <text x="464" y="76" font-size="9" fill="#7C7972">53.3% · 입력 17,577 tok</text>

        <text x="0" y="132" font-size="9.5" font-weight="600" letter-spacing="1.2" fill="#C83E2B">AFTER — CONTEXT MANAGER (3-STAGE BUDGETED ASSEMBLY)</text>
        <line x1="0" y1="140" x2="640" y2="140" stroke="#111110" stroke-width="1.2"/>

        <rect x="0" y="158" width="194" height="206" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="0" y="158" width="194" height="3" fill="#C83E2B"/>
        <text x="14" y="182" font-size="9" font-weight="600" letter-spacing="1" fill="#C83E2B">01 / RETRIEVAL</text>
        <text x="14" y="202" font-size="12" font-weight="600" fill="#111110">현재 질문 + 세션 이력</text>
        <line x1="14" y1="214" x2="180" y2="214" stroke="#D6D3CB" stroke-width="0.8"/>
        <text x="14" y="236" font-size="10" fill="#3A3936">— 최신 발화 우선 확보</text>
        <text x="14" y="258" font-size="10" fill="#3A3936">— 동일 세션 최대 200건 후보</text>
        <text x="14" y="280" font-size="10" fill="#3A3936">— 질문 단어 · 대화·퀴즈 참조</text>
        <text x="24" y="296" font-size="10" fill="#3A3936">규칙으로 관련 발화 선별</text>
        <line x1="14" y1="322" x2="180" y2="322" stroke="#D6D3CB" stroke-width="0.8"/>
        <text x="14" y="344" font-size="9.5" font-weight="600" fill="#111110">→ 퀴즈 result 필드 복구</text>
        <line x1="194" y1="261" x2="220" y2="261" stroke="#C83E2B" stroke-width="1.4" marker-end="url(#gc-ko-red)"/>

        <rect x="224" y="158" width="196" height="206" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="224" y="158" width="196" height="3" fill="#111110"/>
        <text x="238" y="182" font-size="9" font-weight="600" letter-spacing="1" fill="#7C7972">02 / BUDGET SPLIT</text>
        <text x="238" y="202" font-size="12" font-weight="600" fill="#111110">정보 유형별 예산 분리</text>
        <line x1="238" y1="214" x2="406" y2="214" stroke="#D6D3CB" stroke-width="0.8"/>
        <rect x="238" y="228" width="168" height="46" fill="#ECEAE3"/>
        <line x1="238" y1="228" x2="238" y2="274" stroke="#C83E2B" stroke-width="2.5"/>
        <text x="248" y="247" font-size="10" font-weight="600" fill="#111110">대화 이력 · 2,000 tok</text>
        <text x="248" y="263" font-size="9.2" fill="#4A4A46">사용자 조건 · 퀴즈 문항 보존</text>
        <rect x="238" y="284" width="168" height="46" fill="#ECEAE3"/>
        <line x1="238" y1="284" x2="238" y2="330" stroke="#111110" stroke-width="2.5"/>
        <text x="248" y="303" font-size="10" font-weight="600" fill="#111110">도구 결과 · 1,600 tok</text>
        <text x="248" y="319" font-size="9.2" fill="#4A4A46">장문 검색 결과 핵심 압축</text>
        <text x="238" y="350" font-size="8.8" fill="#7C7972">추정: o200k_base 토크나이저</text>
        <line x1="420" y1="261" x2="446" y2="261" stroke="#111110" stroke-width="1.4" marker-end="url(#gc-ko-ink)"/>

        <rect x="450" y="158" width="190" height="206" fill="#141413"/>
        <text x="464" y="182" font-size="9" font-weight="600" letter-spacing="1" fill="#E25845">03 / SHARED CONTEXT</text>
        <text x="464" y="202" font-size="12" font-weight="600" fill="#F4F3EE">판단·답변 일관성</text>
        <line x1="464" y1="214" x2="626" y2="214" stroke="#2E2D2A" stroke-width="0.8"/>
        <rect x="464" y="230" width="162" height="36" fill="none" stroke="#57554E" stroke-width="1"/>
        <text x="545" y="252" text-anchor="middle" font-size="10.5" font-weight="600" fill="#F4F3EE">Planner (계획 수립)</text>
        <rect x="464" y="276" width="162" height="36" fill="#C83E2B"/>
        <text x="545" y="298" text-anchor="middle" font-size="10.5" font-weight="600" fill="#F4F3EE">Answer Tool (답변 생성)</text>
        <text x="464" y="340" font-size="10.5" font-weight="600" fill="#F4F3EE">충족 13 / 15 (86.7%)</text>
        <text x="464" y="355" font-size="9" fill="#C5C2B8">입력 토큰 -45.7% 절감</text>
      </svg>`,

      gotionRouting: `<svg class="schematic" viewBox="0 0 980 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="도구 라우팅 및 2단계 실행 전 검증 흐름도">
        <defs>
          <marker id="gr-ko-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
          <marker id="gr-ko-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
        </defs>
        <text x="0" y="16" font-size="9" font-weight="600" letter-spacing="1.2" fill="#7C7972">STAGE 01 · SCOPE FILTERING</text>
        <line x1="0" y1="24" x2="310" y2="24" stroke="#B5B1A8" stroke-width="1"/>
        <text x="334" y="16" font-size="9" font-weight="600" letter-spacing="1.2" fill="#C83E2B">STAGE 02 · PLAN &amp; DUAL VERIFICATION GATE</text>
        <line x1="334" y1="24" x2="736" y2="24" stroke="#C83E2B" stroke-width="1.2"/>
        <text x="760" y="16" font-size="9" font-weight="600" letter-spacing="1.2" fill="#111110">STAGE 03 · EXECUTION</text>
        <line x1="760" y1="24" x2="980" y2="24" stroke="#111110" stroke-width="1.2"/>

        <rect x="0" y="44" width="90" height="148" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="12" y="68" font-size="8.5" font-weight="600" fill="#7C7972">01</text>
        <text x="12" y="90" font-size="12" font-weight="600" fill="#111110">Route</text>
        <text x="12" y="114" font-size="9.5" fill="#4A4A46">요청 의도</text>
        <text x="12" y="129" font-size="9.5" fill="#4A4A46">분류</text>
        <line x1="90" y1="118" x2="108" y2="118" stroke="#111110" stroke-width="1.2" marker-end="url(#gr-ko-ink)"/>

        <rect x="110" y="44" width="94" height="148" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="122" y="68" font-size="8.5" font-weight="600" fill="#7C7972">02</text>
        <text x="122" y="90" font-size="12" font-weight="600" fill="#111110">Policy</text>
        <text x="122" y="114" font-size="9.5" fill="#4A4A46">허용 도구</text>
        <text x="122" y="129" font-size="9.5" fill="#4A4A46">범위 결정</text>
        <line x1="204" y1="118" x2="220" y2="118" stroke="#111110" stroke-width="1.2" marker-end="url(#gr-ko-ink)"/>

        <rect x="222" y="44" width="88" height="148" fill="#ECEAE3" stroke="#111110" stroke-width="1"/>
        <text x="234" y="68" font-size="8.5" font-weight="600" fill="#7C7972">03</text>
        <text x="234" y="90" font-size="11.5" font-weight="600" fill="#111110">Registry</text>
        <text x="234" y="114" font-size="9.5" fill="#4A4A46">선별된</text>
        <text x="234" y="129" font-size="9.5" fill="#4A4A46">스키마만</text>
        <text x="234" y="144" font-size="9.5" fill="#4A4A46">노출</text>
        <line x1="310" y1="118" x2="332" y2="118" stroke="#C83E2B" stroke-width="1.4" marker-end="url(#gr-ko-red)"/>

        <rect x="334" y="44" width="118" height="148" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="346" y="68" font-size="8.5" font-weight="600" fill="#7C7972">04</text>
        <text x="346" y="90" font-size="12" font-weight="600" fill="#111110">Planner</text>
        <text x="346" y="114" font-size="9.5" fill="#4A4A46">허용 도구와</text>
        <text x="346" y="129" font-size="9.5" fill="#4A4A46">조립 문맥으로</text>
        <text x="346" y="144" font-size="9.5" fill="#4A4A46">실행 순서 생성</text>
        <line x1="452" y1="118" x2="472" y2="118" stroke="#C83E2B" stroke-width="1.4" marker-end="url(#gr-ko-red)"/>

        <rect x="474" y="44" width="124" height="148" fill="none" stroke="#C83E2B" stroke-width="1.2"/>
        <rect x="474" y="44" width="124" height="3" fill="#C83E2B"/>
        <text x="486" y="68" font-size="8.5" font-weight="600" fill="#C83E2B">05 · CODE</text>
        <text x="486" y="90" font-size="12" font-weight="600" fill="#111110">Validator</text>
        <text x="486" y="114" font-size="9.5" fill="#3A3936">허용 목록</text>
        <text x="486" y="129" font-size="9.5" fill="#3A3936">필수 인자</text>
        <text x="486" y="144" font-size="9.5" fill="#3A3936">단계 참조 검사</text>
        <line x1="598" y1="118" x2="616" y2="118" stroke="#C83E2B" stroke-width="1.4" marker-end="url(#gr-ko-red)"/>

        <rect x="618" y="44" width="118" height="148" fill="none" stroke="#C83E2B" stroke-width="1.2"/>
        <rect x="618" y="44" width="118" height="3" fill="#C83E2B"/>
        <text x="630" y="68" font-size="8.5" font-weight="600" fill="#C83E2B">06 · INTENT</text>
        <text x="630" y="90" font-size="12" font-weight="600" fill="#111110">Critic</text>
        <text x="630" y="114" font-size="9.5" fill="#3A3936">현재 의도와</text>
        <text x="630" y="129" font-size="9.5" fill="#3A3936">도구 순서의</text>
        <text x="630" y="144" font-size="9.5" fill="#3A3936">정합성 검토</text>
        <line x1="736" y1="118" x2="758" y2="118" stroke="#111110" stroke-width="1.4" marker-end="url(#gr-ko-ink)"/>

        <rect x="760" y="44" width="220" height="148" fill="#141413"/>
        <text x="776" y="68" font-size="8.5" font-weight="600" fill="#E25845">07 · VERIFIED RUN</text>
        <text x="776" y="92" font-size="13" font-weight="600" fill="#F4F3EE">Executor → Result Validator</text>
        <line x1="776" y1="106" x2="964" y2="106" stroke="#2E2D2A" stroke-width="0.8"/>
        <text x="776" y="128" font-size="10" fill="#C5C2B8">• 검증 통과 계획만 실제 도구 호출</text>
        <text x="776" y="148" font-size="10" fill="#C5C2B8">• 실행 결과 확인 후 최종 응답 반환</text>

        <line x1="474" y1="214" x2="736" y2="214" stroke="#C83E2B" stroke-width="0.9"/>
        <text x="605" y="232" text-anchor="middle" font-size="9.5" font-weight="600" fill="#C83E2B">검증 게이트 미통과 시 도구 실행 차단</text>
      </svg>`,

      folioContract: `<svg class="schematic" viewBox="0 0 640 206" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PDF와 이미지 공통 페이지 토큰 정규화 다이어그램">
        <defs>
          <marker id="fc-ko-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
          <marker id="fc-ko-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
        </defs>
        <rect x="0" y="18" width="148" height="68" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="14" y="42" font-size="11.5" font-weight="600" fill="#111110">PDF 문서</text>
        <text x="14" y="61" font-size="9.5" fill="#7C7972">pdfplumber 텍스트·좌표</text>
        <rect x="0" y="114" width="148" height="68" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="14" y="138" font-size="11.5" font-weight="600" fill="#111110">이미지 문서</text>
        <text x="14" y="157" font-size="9.5" fill="#7C7972">EasyOCR 텍스트·bbox</text>

        <path d="M 148 52 L 178 52 L 178 100 L 208 100" fill="none" stroke="#C83E2B" stroke-width="1.3" marker-end="url(#fc-ko-red)"/>
        <path d="M 148 148 L 178 148 L 178 100" fill="none" stroke="#C83E2B" stroke-width="1.3"/>

        <rect x="212" y="28" width="194" height="144" fill="#ECEAE3" stroke="#111110" stroke-width="1"/>
        <rect x="212" y="28" width="194" height="3" fill="#C83E2B"/>
        <text x="226" y="54" font-size="8.5" font-weight="600" letter-spacing="1" fill="#C83E2B">UNIFIED CONTRACT</text>
        <text x="226" y="78" font-size="12.5" font-weight="600" fill="#111110">공통 페이지 토큰</text>
        <line x1="226" y1="92" x2="392" y2="92" stroke="#B5B1A8" stroke-width="0.8"/>
        <text x="226" y="114" font-size="10" font-weight="600" fill="#111110">page · text · bbox</text>
        <text x="226" y="134" font-size="9.5" fill="#4A4A46">입력 포맷 종속성 격리 경계</text>
        <line x1="406" y1="100" x2="438" y2="100" stroke="#111110" stroke-width="1.4" marker-end="url(#fc-ko-ink)"/>

        <rect x="442" y="28" width="198" height="144" fill="#141413"/>
        <text x="456" y="54" font-size="8.5" font-weight="600" letter-spacing="1" fill="#E25845">LAYOUT GROUPING</text>
        <text x="456" y="78" font-size="12.5" font-weight="600" fill="#F4F3EE">_tokens_to_blocks</text>
        <line x1="456" y1="92" x2="626" y2="92" stroke="#2E2D2A" stroke-width="0.8"/>
        <text x="456" y="114" font-size="9.8" fill="#C5C2B8">인접 좌표 기반 블록 병합</text>
        <text x="456" y="134" font-size="9.8" font-weight="600" fill="#F4F3EE">→ Pydantic 분석 파이프라인</text>
      </svg>`,

      folioParallel: `<svg class="schematic" viewBox="0 0 980 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="순차 핵심 분석 후 3개 작업 스레드 병렬 실행 DAG">
        <defs>
          <marker id="fp-ko-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
          <marker id="fp-ko-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
        </defs>
        <text x="0" y="16" font-size="9" font-weight="600" letter-spacing="1.2" fill="#7C7972">STEP 01 · SEQUENTIAL</text>
        <line x1="0" y1="24" x2="250" y2="24" stroke="#B5B1A8" stroke-width="1"/>
        <text x="314" y="16" font-size="9" font-weight="600" letter-spacing="1.2" fill="#C83E2B">STEP 02 · PARALLEL FAN-OUT (3 WORKER THREADS)</text>
        <line x1="314" y1="24" x2="684" y2="24" stroke="#C83E2B" stroke-width="1.2"/>
        <text x="748" y="16" font-size="9" font-weight="600" letter-spacing="1.2" fill="#111110">STEP 03 · MERGED CONTRACT</text>
        <line x1="748" y1="24" x2="980" y2="24" stroke="#111110" stroke-width="1.2"/>

        <rect x="0" y="76" width="112" height="108" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="14" y="104" font-size="8.5" font-weight="600" fill="#7C7972">INPUT</text>
        <text x="14" y="128" font-size="11.5" font-weight="600" fill="#111110">구조화</text>
        <text x="14" y="145" font-size="11.5" font-weight="600" fill="#111110">포트폴리오</text>
        <line x1="112" y1="130" x2="136" y2="130" stroke="#111110" stroke-width="1.2" marker-end="url(#fp-ko-ink)"/>

        <rect x="138" y="76" width="112" height="108" fill="#ECEAE3" stroke="#111110" stroke-width="1"/>
        <text x="152" y="104" font-size="8.5" font-weight="600" fill="#C83E2B">CORE</text>
        <text x="152" y="128" font-size="11.5" font-weight="600" fill="#111110">핵심 분석</text>
        <text x="152" y="146" font-size="9.2" fill="#4A4A46">Core Analysis</text>

        <path d="M 250 130 L 284 130 L 284 64 L 312 64" fill="none" stroke="#C83E2B" stroke-width="1.3" marker-end="url(#fp-ko-red)"/>
        <line x1="250" y1="130" x2="312" y2="130" stroke="#C83E2B" stroke-width="1.3" marker-end="url(#fp-ko-red)"/>
        <path d="M 250 130 L 284 130 L 284 196 L 312 196" fill="none" stroke="#C83E2B" stroke-width="1.3" marker-end="url(#fp-ko-red)"/>

        <rect x="314" y="38" width="370" height="52" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="314" y="38" width="4" height="52" fill="#C83E2B"/>
        <text x="330" y="61" font-size="11.5" font-weight="600" fill="#111110">Worker 01 · 회사 추천</text>
        <text x="670" y="61" text-anchor="end" font-size="9.5" fill="#7C7972">recommended_companies</text>
        <text x="330" y="78" font-size="9" fill="#4A4A46">공통 구조 + 핵심 분석 참조 (독립 실행)</text>

        <rect x="314" y="104" width="370" height="52" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="314" y="104" width="4" height="52" fill="#C83E2B"/>
        <text x="330" y="127" font-size="11.5" font-weight="600" fill="#111110">Worker 02 · 포트폴리오 리뷰</text>
        <text x="670" y="127" text-anchor="end" font-size="9.5" fill="#7C7972">portfolio_review</text>
        <text x="330" y="144" font-size="9" fill="#4A4A46">공통 구조 + 핵심 분석 참조 (독립 실행)</text>

        <rect x="314" y="170" width="370" height="52" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="314" y="170" width="4" height="52" fill="#C83E2B"/>
        <text x="330" y="193" font-size="11.5" font-weight="600" fill="#111110">Worker 03 · 성장 로드맵</text>
        <text x="670" y="193" text-anchor="end" font-size="9.5" fill="#7C7972">roadmap</text>
        <text x="330" y="210" font-size="9" fill="#4A4A46">공통 구조 + 핵심 분석 참조 (독립 실행)</text>

        <path d="M 684 64 L 716 64 L 716 130 L 746 130" fill="none" stroke="#111110" stroke-width="1.3" marker-end="url(#fp-ko-ink)"/>
        <line x1="684" y1="130" x2="746" y2="130" stroke="#111110" stroke-width="1.3" marker-end="url(#fp-ko-ink)"/>
        <path d="M 684 196 L 716 196 L 716 130" fill="none" stroke="#111110" stroke-width="1.3"/>

        <rect x="748" y="68" width="232" height="124" fill="#141413"/>
        <text x="766" y="94" font-size="8.5" font-weight="600" letter-spacing="1" fill="#E25845">ALL-WAIT JOIN</text>
        <text x="766" y="120" font-size="15" font-weight="600" fill="#F4F3EE">consulting</text>
        <line x1="766" y1="134" x2="962" y2="134" stroke="#2E2D2A" stroke-width="0.8"/>
        <text x="766" y="156" font-size="9.5" fill="#C5C2B8">핵심 분석 + 세부 결과 3건 병합</text>
        <text x="766" y="174" font-size="9.5" fill="#827F77">단일 API 응답 계약 반환</text>
      </svg>`,

      chigoSignal: `<svg class="schematic" viewBox="0 0 640 375" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="chi-go 음성 전사, 조건부 재인식 및 사용자 확인 경계 다이어그램">
        <defs>
          <marker id="cs-ko-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
          <marker id="cs-ko-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
        </defs>
        <rect x="0" y="16" width="186" height="106" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="14" y="38" font-size="8.5" font-weight="600" letter-spacing="1" fill="#7C7972">01 / PREPROCESS</text>
        <text x="14" y="60" font-size="12" font-weight="600" fill="#111110">Silero VAD + Mel</text>
        <text x="14" y="82" font-size="9.5" fill="#4A4A46">음성 구간 탐지 후</text>
        <text x="14" y="98" font-size="9.5" fill="#4A4A46">Whisper Mel 특징 추출</text>
        <line x1="186" y1="69" x2="222" y2="69" stroke="#111110" stroke-width="1.3" marker-end="url(#cs-ko-ink)"/>

        <rect x="226" y="16" width="194" height="106" fill="#ECEAE3" stroke="#111110" stroke-width="1"/>
        <rect x="226" y="16" width="194" height="3" fill="#C83E2B"/>
        <text x="240" y="38" font-size="8.5" font-weight="600" letter-spacing="1" fill="#C83E2B">02 / FIRST PASS</text>
        <text x="240" y="60" font-size="12" font-weight="600" fill="#111110">Encoder → Decoder</text>
        <text x="240" y="82" font-size="9.5" fill="#3A3936">음향 표현 인코딩 후</text>
        <text x="240" y="98" font-size="9.5" fill="#3A3936">1차 한국어 전사 생성</text>
        <line x1="420" y1="69" x2="456" y2="69" stroke="#111110" stroke-width="1.3" marker-end="url(#cs-ko-ink)"/>

        <rect x="460" y="16" width="180" height="106" fill="none" stroke="#111110" stroke-width="1.2"/>
        <text x="474" y="38" font-size="8.5" font-weight="600" letter-spacing="1" fill="#7C7972">CHECK</text>
        <text x="474" y="60" font-size="12" font-weight="600" fill="#111110">명령·인자 검출?</text>
        <line x1="474" y1="74" x2="626" y2="74" stroke="#D6D3CB" stroke-width="0.8"/>
        <text x="474" y="96" font-size="9.5" fill="#4A4A46">미검출 시 조건부 재인식</text>

        <path d="M 550 122 L 550 182 L 424 182" fill="none" stroke="#C83E2B" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#cs-ko-red)"/>
        <text x="540" y="156" text-anchor="end" font-size="9" font-weight="600" fill="#C83E2B">미검출 시 1회 분기</text>

        <rect x="0" y="150" width="420" height="72" fill="none" stroke="#C83E2B" stroke-width="1.2"/>
        <rect x="0" y="150" width="4" height="72" fill="#C83E2B"/>
        <text x="16" y="172" font-size="8.8" font-weight="600" letter-spacing="1" fill="#C83E2B">CONDITIONAL RETRY — 한국어 수사 문맥 프롬프트</text>
        <text x="16" y="192" font-size="10.5" font-weight="600" fill="#111110">동일 요청 내 Encoder 출력 재사용 → Decoder만 재실행</text>
        <text x="16" y="209" font-size="9.2" fill="#4A4A46">중복 인코딩을 제거해 정확도 유지 + CPU 꼬리 지연(p95) 35.1% 단축</text>

        <line x1="320" y1="222" x2="320" y2="258" stroke="#111110" stroke-width="1.4" marker-end="url(#cs-ko-ink)"/>

        <rect x="0" y="262" width="640" height="98" fill="#141413"/>
        <text x="18" y="286" font-size="8.5" font-weight="600" letter-spacing="1.2" fill="#E25845">03 / SAFETY BOUNDARY — CONFIRMATION HANDOFF</text>
        <line x1="18" y1="296" x2="622" y2="296" stroke="#2E2D2A" stroke-width="0.8"/>
        <text x="18" y="320" font-size="10.8" font-weight="600" fill="#F4F3EE">허용 명령·인자 검증 + 보정 이력 보존</text>
        <text x="18" y="338" font-size="9.2" fill="#C5C2B8">발음 보정 시 원문 텍스트와 보정 방법 함께 기록</text>
        <line x1="316" y1="306" x2="316" y2="346" stroke="#2E2D2A" stroke-width="1"/>
        <text x="336" y="320" font-size="10.8" font-weight="600" fill="#E25845">타수 후보 반환 → 사용자 확인 단계</text>
        <text x="336" y="338" font-size="9.2" fill="#C5C2B8">실제 경기 점수 확정은 앱의 별도 단계로 분리</text>
      </svg>`
    },
    en: {
      gotionContext: `<svg class="schematic" viewBox="0 0 640 385" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gotion Agent before and after context assembly diagram">
        <defs>
          <marker id="gc-en-gray" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#7C7972"/></marker>
          <marker id="gc-en-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
          <marker id="gc-en-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
        </defs>
        <text x="0" y="18" font-size="9.5" font-weight="600" letter-spacing="1.2" fill="#7C7972">BEFORE — FIXED 8-TURN WINDOW</text>
        <line x1="0" y1="26" x2="640" y2="26" stroke="#D6D3CB" stroke-width="0.8"/>
        <rect x="0" y="42" width="160" height="44" fill="none" stroke="#B5B1A8" stroke-width="1"/>
        <text x="12" y="61" font-size="10.5" font-weight="600" fill="#4A4A46">Session History</text>
        <text x="12" y="76" font-size="9" fill="#7C7972">All turns + tool outputs</text>
        <line x1="160" y1="64" x2="196" y2="64" stroke="#7C7972" stroke-width="1" marker-end="url(#gc-en-gray)"/>
        <rect x="200" y="42" width="212" height="44" fill="#ECEAE3" stroke="#B5B1A8" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="212" y="61" font-size="10.5" font-weight="600" fill="#4A4A46">Last 8 Turns × 1,000 Chars</text>
        <text x="212" y="76" font-size="9" fill="#7C7972">Drops quiz result · loses constraints</text>
        <line x1="412" y1="64" x2="448" y2="64" stroke="#7C7972" stroke-width="1" marker-end="url(#gc-en-gray)"/>
        <rect x="452" y="42" width="188" height="44" fill="none" stroke="#B5B1A8" stroke-width="1"/>
        <text x="464" y="61" font-size="10.5" font-weight="600" fill="#7C7972">Pass 8 / 15</text>
        <text x="464" y="76" font-size="9" fill="#7C7972">53.3% · 17,577 input tok</text>

        <text x="0" y="132" font-size="9.5" font-weight="600" letter-spacing="1.2" fill="#C83E2B">AFTER — CONTEXT MANAGER (3-STAGE BUDGETED ASSEMBLY)</text>
        <line x1="0" y1="140" x2="640" y2="140" stroke="#111110" stroke-width="1.2"/>

        <rect x="0" y="158" width="194" height="206" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="0" y="158" width="194" height="3" fill="#C83E2B"/>
        <text x="14" y="182" font-size="9" font-weight="600" letter-spacing="1" fill="#C83E2B">01 / RETRIEVAL</text>
        <text x="14" y="202" font-size="12" font-weight="600" fill="#111110">Query + History</text>
        <line x1="14" y1="214" x2="180" y2="214" stroke="#D6D3CB" stroke-width="0.8"/>
        <text x="14" y="236" font-size="10" fill="#3A3936">— Prioritize recent turns</text>
        <text x="14" y="258" font-size="10" fill="#3A3936">— Up to 200 candidates</text>
        <text x="14" y="280" font-size="10" fill="#3A3936">— Query terms, chat &amp; quiz</text>
        <text x="24" y="296" font-size="10" fill="#3A3936">reference-cue selection</text>
        <line x1="14" y1="322" x2="180" y2="322" stroke="#D6D3CB" stroke-width="0.8"/>
        <text x="14" y="344" font-size="9.5" font-weight="600" fill="#111110">→ Quiz result recovered</text>
        <line x1="194" y1="261" x2="220" y2="261" stroke="#C83E2B" stroke-width="1.4" marker-end="url(#gc-en-red)"/>

        <rect x="224" y="158" width="196" height="206" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="224" y="158" width="196" height="3" fill="#111110"/>
        <text x="238" y="182" font-size="9" font-weight="600" letter-spacing="1" fill="#7C7972">02 / BUDGET SPLIT</text>
        <text x="238" y="202" font-size="12" font-weight="600" fill="#111110">Typed Token Budgets</text>
        <line x1="238" y1="214" x2="406" y2="214" stroke="#D6D3CB" stroke-width="0.8"/>
        <rect x="238" y="228" width="168" height="46" fill="#ECEAE3"/>
        <line x1="238" y1="228" x2="238" y2="274" stroke="#C83E2B" stroke-width="2.5"/>
        <text x="248" y="247" font-size="10" font-weight="600" fill="#111110">Chat History · 2,000 tok</text>
        <text x="248" y="263" font-size="9.2" fill="#4A4A46">Keep constraints &amp; quizzes</text>
        <rect x="238" y="284" width="168" height="46" fill="#ECEAE3"/>
        <line x1="238" y1="284" x2="238" y2="330" stroke="#111110" stroke-width="2.5"/>
        <text x="248" y="303" font-size="10" font-weight="600" fill="#111110">Tool Output · 1,600 tok</text>
        <text x="248" y="319" font-size="9.2" fill="#4A4A46">Compress verbose search</text>
        <text x="238" y="350" font-size="8.8" fill="#7C7972">Estimator: o200k_base</text>
        <line x1="420" y1="261" x2="446" y2="261" stroke="#111110" stroke-width="1.4" marker-end="url(#gc-en-ink)"/>

        <rect x="450" y="158" width="190" height="206" fill="#141413"/>
        <text x="464" y="182" font-size="9" font-weight="600" letter-spacing="1" fill="#E25845">03 / SHARED CONTEXT</text>
        <text x="464" y="202" font-size="12" font-weight="600" fill="#F4F3EE">Stage Alignment</text>
        <line x1="464" y1="214" x2="626" y2="214" stroke="#2E2D2A" stroke-width="0.8"/>
        <rect x="464" y="230" width="162" height="36" fill="none" stroke="#57554E" stroke-width="1"/>
        <text x="545" y="252" text-anchor="middle" font-size="10.5" font-weight="600" fill="#F4F3EE">Planner</text>
        <rect x="464" y="276" width="162" height="36" fill="#C83E2B"/>
        <text x="545" y="298" text-anchor="middle" font-size="10.5" font-weight="600" fill="#F4F3EE">Answer Tool</text>
        <text x="464" y="340" font-size="10.5" font-weight="600" fill="#F4F3EE">Pass 13 / 15 (86.7%)</text>
        <text x="464" y="355" font-size="9" fill="#C5C2B8">Input tokens -45.7%</text>
      </svg>`,

      gotionRouting: `<svg class="schematic" viewBox="0 0 980 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tool routing and dual pre-execution verification gate">
        <defs>
          <marker id="gr-en-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
          <marker id="gr-en-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
        </defs>
        <text x="0" y="16" font-size="9" font-weight="600" letter-spacing="1.2" fill="#7C7972">STAGE 01 · SCOPE FILTERING</text>
        <line x1="0" y1="24" x2="310" y2="24" stroke="#B5B1A8" stroke-width="1"/>
        <text x="334" y="16" font-size="9" font-weight="600" letter-spacing="1.2" fill="#C83E2B">STAGE 02 · PLAN &amp; DUAL VERIFICATION GATE</text>
        <line x1="334" y1="24" x2="736" y2="24" stroke="#C83E2B" stroke-width="1.2"/>
        <text x="760" y="16" font-size="9" font-weight="600" letter-spacing="1.2" fill="#111110">STAGE 03 · EXECUTION</text>
        <line x1="760" y1="24" x2="980" y2="24" stroke="#111110" stroke-width="1.2"/>

        <rect x="0" y="44" width="90" height="148" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="12" y="68" font-size="8.5" font-weight="600" fill="#7C7972">01</text>
        <text x="12" y="90" font-size="12" font-weight="600" fill="#111110">Route</text>
        <text x="12" y="114" font-size="9.5" fill="#4A4A46">Classify</text>
        <text x="12" y="129" font-size="9.5" fill="#4A4A46">intent</text>
        <line x1="90" y1="118" x2="108" y2="118" stroke="#111110" stroke-width="1.2" marker-end="url(#gr-en-ink)"/>

        <rect x="110" y="44" width="94" height="148" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="122" y="68" font-size="8.5" font-weight="600" fill="#7C7972">02</text>
        <text x="122" y="90" font-size="12" font-weight="600" fill="#111110">Policy</text>
        <text x="122" y="114" font-size="9.5" fill="#4A4A46">Allowed</text>
        <text x="122" y="129" font-size="9.5" fill="#4A4A46">tool scope</text>
        <line x1="204" y1="118" x2="220" y2="118" stroke="#111110" stroke-width="1.2" marker-end="url(#gr-en-ink)"/>

        <rect x="222" y="44" width="88" height="148" fill="#ECEAE3" stroke="#111110" stroke-width="1"/>
        <text x="234" y="68" font-size="8.5" font-weight="600" fill="#7C7972">03</text>
        <text x="234" y="90" font-size="11.5" font-weight="600" fill="#111110">Registry</text>
        <text x="234" y="114" font-size="9.5" fill="#4A4A46">Expose</text>
        <text x="234" y="129" font-size="9.5" fill="#4A4A46">filtered</text>
        <text x="234" y="144" font-size="9.5" fill="#4A4A46">schemas</text>
        <line x1="310" y1="118" x2="332" y2="118" stroke="#C83E2B" stroke-width="1.4" marker-end="url(#gr-en-red)"/>

        <rect x="334" y="44" width="118" height="148" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="346" y="68" font-size="8.5" font-weight="600" fill="#7C7972">04</text>
        <text x="346" y="90" font-size="12" font-weight="600" fill="#111110">Planner</text>
        <text x="346" y="114" font-size="9.5" fill="#4A4A46">Build plan</text>
        <text x="346" y="129" font-size="9.5" fill="#4A4A46">with filtered</text>
        <text x="346" y="144" font-size="9.5" fill="#4A4A46">tools + ctx</text>
        <line x1="452" y1="118" x2="472" y2="118" stroke="#C83E2B" stroke-width="1.4" marker-end="url(#gr-en-red)"/>

        <rect x="474" y="44" width="124" height="148" fill="none" stroke="#C83E2B" stroke-width="1.2"/>
        <rect x="474" y="44" width="124" height="3" fill="#C83E2B"/>
        <text x="486" y="68" font-size="8.5" font-weight="600" fill="#C83E2B">05 · CODE</text>
        <text x="486" y="90" font-size="12" font-weight="600" fill="#111110">Validator</text>
        <text x="486" y="114" font-size="9.5" fill="#3A3936">Allow-list</text>
        <text x="486" y="129" font-size="9.5" fill="#3A3936">Required args</text>
        <text x="486" y="144" font-size="9.5" fill="#3A3936">Step references</text>
        <line x1="598" y1="118" x2="616" y2="118" stroke="#C83E2B" stroke-width="1.4" marker-end="url(#gr-en-red)"/>

        <rect x="618" y="44" width="118" height="148" fill="none" stroke="#C83E2B" stroke-width="1.2"/>
        <rect x="618" y="44" width="118" height="3" fill="#C83E2B"/>
        <text x="630" y="68" font-size="8.5" font-weight="600" fill="#C83E2B">06 · INTENT</text>
        <text x="630" y="90" font-size="12" font-weight="600" fill="#111110">Critic</text>
        <text x="630" y="114" font-size="9.5" fill="#3A3936">Verify intent</text>
        <text x="630" y="129" font-size="9.5" fill="#3A3936">&amp; tool order</text>
        <text x="630" y="144" font-size="9.5" fill="#3A3936">alignment</text>
        <line x1="736" y1="118" x2="758" y2="118" stroke="#111110" stroke-width="1.4" marker-end="url(#gr-en-ink)"/>

        <rect x="760" y="44" width="220" height="148" fill="#141413"/>
        <text x="776" y="68" font-size="8.5" font-weight="600" fill="#E25845">07 · VERIFIED RUN</text>
        <text x="776" y="92" font-size="13" font-weight="600" fill="#F4F3EE">Executor → Result Validator</text>
        <line x1="776" y1="106" x2="964" y2="106" stroke="#2E2D2A" stroke-width="0.8"/>
        <text x="776" y="128" font-size="10" fill="#C5C2B8">• Invoke tools only after both pass</text>
        <text x="776" y="148" font-size="10" fill="#C5C2B8">• Validate output before replying</text>

        <line x1="474" y1="214" x2="736" y2="214" stroke="#C83E2B" stroke-width="0.9"/>
        <text x="605" y="232" text-anchor="middle" font-size="9.5" font-weight="600" fill="#C83E2B">Blocks tool execution if either gate fails</text>
      </svg>`,

      folioContract: `<svg class="schematic" viewBox="0 0 640 206" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PDF and image unified page token contract diagram">
        <defs>
          <marker id="fc-en-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
          <marker id="fc-en-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
        </defs>
        <rect x="0" y="18" width="148" height="68" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="14" y="42" font-size="11.5" font-weight="600" fill="#111110">PDF Document</text>
        <text x="14" y="61" font-size="9.5" fill="#7C7972">pdfplumber text &amp; coords</text>
        <rect x="0" y="114" width="148" height="68" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="14" y="138" font-size="11.5" font-weight="600" fill="#111110">Image Document</text>
        <text x="14" y="157" font-size="9.5" fill="#7C7972">EasyOCR text &amp; bbox</text>

        <path d="M 148 52 L 178 52 L 178 100 L 208 100" fill="none" stroke="#C83E2B" stroke-width="1.3" marker-end="url(#fc-en-red)"/>
        <path d="M 148 148 L 178 148 L 178 100" fill="none" stroke="#C83E2B" stroke-width="1.3"/>

        <rect x="212" y="28" width="194" height="144" fill="#ECEAE3" stroke="#111110" stroke-width="1"/>
        <rect x="212" y="28" width="194" height="3" fill="#C83E2B"/>
        <text x="226" y="54" font-size="8.5" font-weight="600" letter-spacing="1" fill="#C83E2B">UNIFIED CONTRACT</text>
        <text x="226" y="78" font-size="12.5" font-weight="600" fill="#111110">Shared Page Tokens</text>
        <line x1="226" y1="92" x2="392" y2="92" stroke="#B5B1A8" stroke-width="0.8"/>
        <text x="226" y="114" font-size="10" font-weight="600" fill="#111110">page · text · bbox</text>
        <text x="226" y="134" font-size="9.5" fill="#4A4A46">Format isolation boundary</text>
        <line x1="406" y1="100" x2="438" y2="100" stroke="#111110" stroke-width="1.4" marker-end="url(#fc-en-ink)"/>

        <rect x="442" y="28" width="198" height="144" fill="#141413"/>
        <text x="456" y="54" font-size="8.5" font-weight="600" letter-spacing="1" fill="#E25845">LAYOUT GROUPING</text>
        <text x="456" y="78" font-size="12.5" font-weight="600" fill="#F4F3EE">_tokens_to_blocks</text>
        <line x1="456" y1="92" x2="626" y2="92" stroke="#2E2D2A" stroke-width="0.8"/>
        <text x="456" y="114" font-size="9.8" fill="#C5C2B8">Merge adjacent bboxes</text>
        <text x="456" y="134" font-size="9.8" font-weight="600" fill="#F4F3EE">→ Pydantic analysis flow</text>
      </svg>`,

      folioParallel: `<svg class="schematic" viewBox="0 0 980 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sequential core followed by 3 parallel worker threads DAG">
        <defs>
          <marker id="fp-en-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
          <marker id="fp-en-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
        </defs>
        <text x="0" y="16" font-size="9" font-weight="600" letter-spacing="1.2" fill="#7C7972">STEP 01 · SEQUENTIAL</text>
        <line x1="0" y1="24" x2="250" y2="24" stroke="#B5B1A8" stroke-width="1"/>
        <text x="314" y="16" font-size="9" font-weight="600" letter-spacing="1.2" fill="#C83E2B">STEP 02 · PARALLEL FAN-OUT (3 WORKER THREADS)</text>
        <line x1="314" y1="24" x2="684" y2="24" stroke="#C83E2B" stroke-width="1.2"/>
        <text x="748" y="16" font-size="9" font-weight="600" letter-spacing="1.2" fill="#111110">STEP 03 · MERGED CONTRACT</text>
        <line x1="748" y1="24" x2="980" y2="24" stroke="#111110" stroke-width="1.2"/>

        <rect x="0" y="76" width="112" height="108" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="14" y="104" font-size="8.5" font-weight="600" fill="#7C7972">INPUT</text>
        <text x="14" y="128" font-size="11.5" font-weight="600" fill="#111110">Structured</text>
        <text x="14" y="145" font-size="11.5" font-weight="600" fill="#111110">Portfolio</text>
        <line x1="112" y1="130" x2="136" y2="130" stroke="#111110" stroke-width="1.2" marker-end="url(#fp-en-ink)"/>

        <rect x="138" y="76" width="112" height="108" fill="#ECEAE3" stroke="#111110" stroke-width="1"/>
        <text x="152" y="104" font-size="8.5" font-weight="600" fill="#C83E2B">CORE</text>
        <text x="152" y="128" font-size="11.5" font-weight="600" fill="#111110">Core Pass</text>
        <text x="152" y="146" font-size="9.2" fill="#4A4A46">Core Analysis</text>

        <path d="M 250 130 L 284 130 L 284 64 L 312 64" fill="none" stroke="#C83E2B" stroke-width="1.3" marker-end="url(#fp-en-red)"/>
        <line x1="250" y1="130" x2="312" y2="130" stroke="#C83E2B" stroke-width="1.3" marker-end="url(#fp-en-red)"/>
        <path d="M 250 130 L 284 130 L 284 196 L 312 196" fill="none" stroke="#C83E2B" stroke-width="1.3" marker-end="url(#fp-en-red)"/>

        <rect x="314" y="38" width="370" height="52" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="314" y="38" width="4" height="52" fill="#C83E2B"/>
        <text x="330" y="61" font-size="11.5" font-weight="600" fill="#111110">Worker 01 · Company Fit</text>
        <text x="670" y="61" text-anchor="end" font-size="9.5" fill="#7C7972">recommended_companies</text>
        <text x="330" y="78" font-size="9" fill="#4A4A46">Reads shared blocks + core pass (independent)</text>

        <rect x="314" y="104" width="370" height="52" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="314" y="104" width="4" height="52" fill="#C83E2B"/>
        <text x="330" y="127" font-size="11.5" font-weight="600" fill="#111110">Worker 02 · Portfolio Review</text>
        <text x="670" y="127" text-anchor="end" font-size="9.5" fill="#7C7972">portfolio_review</text>
        <text x="330" y="144" font-size="9" fill="#4A4A46">Reads shared blocks + core pass (independent)</text>

        <rect x="314" y="170" width="370" height="52" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="314" y="170" width="4" height="52" fill="#C83E2B"/>
        <text x="330" y="193" font-size="11.5" font-weight="600" fill="#111110">Worker 03 · Growth Roadmap</text>
        <text x="670" y="193" text-anchor="end" font-size="9.5" fill="#7C7972">roadmap</text>
        <text x="330" y="210" font-size="9" fill="#4A4A46">Reads shared blocks + core pass (independent)</text>

        <path d="M 684 64 L 716 64 L 716 130 L 746 130" fill="none" stroke="#111110" stroke-width="1.3" marker-end="url(#fp-en-ink)"/>
        <line x1="684" y1="130" x2="746" y2="130" stroke="#111110" stroke-width="1.3" marker-end="url(#fp-en-ink)"/>
        <path d="M 684 196 L 716 196 L 716 130" fill="none" stroke="#111110" stroke-width="1.3"/>

        <rect x="748" y="68" width="232" height="124" fill="#141413"/>
        <text x="766" y="94" font-size="8.5" font-weight="600" letter-spacing="1" fill="#E25845">ALL-WAIT JOIN</text>
        <text x="766" y="120" font-size="15" font-weight="600" fill="#F4F3EE">consulting</text>
        <line x1="766" y1="134" x2="962" y2="134" stroke="#2E2D2A" stroke-width="0.8"/>
        <text x="766" y="156" font-size="9.5" fill="#C5C2B8">Merges core + 3 detail outputs</text>
        <text x="766" y="174" font-size="9.5" fill="#827F77">Single Pydantic response</text>
      </svg>`,

      chigoSignal: `<svg class="schematic" viewBox="0 0 640 375" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="chi-go VAD, Whisper, conditional retry, and confirmation boundary diagram">
        <defs>
          <marker id="cs-en-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
          <marker id="cs-en-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
        </defs>
        <rect x="0" y="16" width="186" height="106" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="14" y="38" font-size="8.5" font-weight="600" letter-spacing="1" fill="#7C7972">01 / PREPROCESS</text>
        <text x="14" y="60" font-size="12" font-weight="600" fill="#111110">Silero VAD + Mel</text>
        <text x="14" y="82" font-size="9.5" fill="#4A4A46">Strip silence frames</text>
        <text x="14" y="98" font-size="9.5" fill="#4A4A46">Extract Mel features</text>
        <line x1="186" y1="69" x2="222" y2="69" stroke="#111110" stroke-width="1.3" marker-end="url(#cs-en-ink)"/>

        <rect x="226" y="16" width="194" height="106" fill="#ECEAE3" stroke="#111110" stroke-width="1"/>
        <rect x="226" y="16" width="194" height="3" fill="#C83E2B"/>
        <text x="240" y="38" font-size="8.5" font-weight="600" letter-spacing="1" fill="#C83E2B">02 / FIRST PASS</text>
        <text x="240" y="60" font-size="12" font-weight="600" fill="#111110">Encoder → Decoder</text>
        <text x="240" y="82" font-size="9.5" fill="#3A3936">Encode acoustics</text>
        <text x="240" y="98" font-size="9.5" fill="#3A3936">Generate pass-1 transcript</text>
        <line x1="420" y1="69" x2="456" y2="69" stroke="#111110" stroke-width="1.3" marker-end="url(#cs-en-ink)"/>

        <rect x="460" y="16" width="180" height="106" fill="none" stroke="#111110" stroke-width="1.2"/>
        <text x="474" y="38" font-size="8.5" font-weight="600" letter-spacing="1" fill="#7C7972">CHECK</text>
        <text x="474" y="60" font-size="12" font-weight="600" fill="#111110">Command Match?</text>
        <line x1="474" y1="74" x2="626" y2="74" stroke="#D6D3CB" stroke-width="0.8"/>
        <text x="474" y="96" font-size="9.5" fill="#4A4A46">Retry once only on miss</text>

        <path d="M 550 122 L 550 182 L 424 182" fill="none" stroke="#C83E2B" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#cs-en-red)"/>
        <text x="540" y="156" text-anchor="end" font-size="9" font-weight="600" fill="#C83E2B">Branch once on miss</text>

        <rect x="0" y="150" width="420" height="72" fill="none" stroke="#C83E2B" stroke-width="1.2"/>
        <rect x="0" y="150" width="4" height="72" fill="#C83E2B"/>
        <text x="16" y="172" font-size="8.8" font-weight="600" letter-spacing="1" fill="#C83E2B">CONDITIONAL RETRY — KOREAN NUMERAL PROMPT</text>
        <text x="16" y="192" font-size="10.5" font-weight="600" fill="#111110">Reuse in-request Encoder output → Re-run Decoder only</text>
        <text x="16" y="209" font-size="9.2" fill="#4A4A46">Skips duplicate encoding: 31/37 intact · CPU p95 -35.1%</text>

        <line x1="320" y1="222" x2="320" y2="258" stroke="#111110" stroke-width="1.4" marker-end="url(#cs-en-ink)"/>

        <rect x="0" y="262" width="640" height="98" fill="#141413"/>
        <text x="18" y="286" font-size="8.5" font-weight="600" letter-spacing="1.2" fill="#E25845">03 / SAFETY BOUNDARY — CONFIRMATION HANDOFF</text>
        <line x1="18" y1="296" x2="622" y2="296" stroke="#2E2D2A" stroke-width="0.8"/>
        <text x="18" y="320" font-size="10.8" font-weight="600" fill="#F4F3EE">Validate allowed commands + keep audit trail</text>
        <text x="18" y="338" font-size="9.2" fill="#C5C2B8">Preserve raw transcript &amp; pronunciation correction log</text>
        <line x1="316" y1="306" x2="316" y2="346" stroke="#2E2D2A" stroke-width="1"/>
        <text x="336" y="320" font-size="10.8" font-weight="600" fill="#E25845">Return candidate → User confirms</text>
        <text x="336" y="338" font-size="9.2" fill="#C5C2B8">Final scorecard commit stays in the app layer</text>
      </svg>`
    }
  };

  /* ==================== CONTENT STORE (KO & EN) ==================== */
  const content = {
    ko: {
      brand: 'PORTFOLIO 2026',
      nav: { index: 'Index', stack: 'Stack', contact: 'Contact' },
      back: '← Index',
      pagerPrev: '이전 프로젝트',
      pagerNext: '다음 프로젝트',
      pagerIndex: '전체 Index',
      footerLeft: '장준민 · AI Engineering Portfolio (2026)',
      footerRight: 'AI SYSTEMS · AGENT · SPEECH',
      metaDescription: '장준민의 AI 엔지니어링 포트폴리오. Gotion Agent 문맥 제어, Folio 문서 정규화·병렬 파이프라인, chi-go 음성 추론 최적화 사례를 소개합니다.',
      docTitleHome: '장준민 — AI 엔지니어링 포트폴리오',
      cover: {
        reg: 'Selected Engineering Case Studies · 01—03',
        wordmark: 'portfolio',
        statement: '긴 대화의 문맥을 설계하고, 비정형 문서와 음성 추론을<br>측정 가능한 API 경계로 연결합니다.',
        authorName: '장준민',
        authorEn: 'AI Engineer · Backend & Inference',
        contacts: [
          { label: 'wkdwnsals0413@gmail.com', href: 'mailto:wkdwnsals0413@gmail.com', ext: false },
          { label: 'github.com/wkd09', href: 'https://github.com/wkd09', ext: true },
          { label: 'linkedin.com/in/junmin09', href: 'https://www.linkedin.com/in/junmin09/', ext: true }
        ]
      },
      index: {
        topLeft: '02 / Index', topCenter: 'Junmin Jang', topRight: 'Overview',
        title: 'Index',
        intro: '문제를 가설과 지표로 분해하고, 실험으로 검증된 구조만 서비스 경계에 남깁니다.<br>세 프로젝트 모두 <strong>입력 정규화 · 추론 효율 · 실행 전 검증</strong>이라는 동일한 엔지니어링 관점으로 설계했습니다.',
        cta: '케이스 스터디 보기 ↗',
        stackStrip: 'Python · FastAPI · Pydantic · LangGraph · Whisper · CTranslate2 · PostgreSQL / pgvector'
      },
      colophon: {
        topLeft: '10 / Colophon', topCenter: 'Junmin Jang / 장준민', topRight: 'Stack & Links',
        kicker: 'Engineering Principles',
        heading: '측정할 수 있는<br>AI 시스템을 만듭니다.',
        lead: '모델 호출 자체보다 입력 정규화, 문맥 제어, 실행 전 검증, 추론 계측처럼 시스템이 흔들리는 경계를 다루는 데 집중합니다.',
        principles: [
          ['01 — 가설과 변수 통제로 검증', '문맥 선택(Gotion)과 Encoder 캐시(chi-go) 모두 단일 변수를 고정해 정확도·토큰·지연의 트레이드오프를 수치로 확인했습니다.'],
          ['02 — 경계 계약으로 복잡도 격리', 'PDF/이미지 공통 토큰(Folio), 허용 도구 필터링(Gotion), 확인 후보 반환(chi-go)처럼 책임을 명확한 스키마로 분리합니다.'],
          ['03 — 안 되는 실험을 명확히 기각', 'Whisper 구조 축소처럼 정확도가 무너지는 최적화는 서비스에 넣지 않고 근거를 남겨 판단의 투명성을 지킵니다.']
        ],
        stackTitle: 'Technical Stack',
        stack: [
          ['Languages', 'Python'],
          ['Backend', 'FastAPI · Pydantic'],
          ['LLM / Agent', 'LangGraph · Hugging Face Transformers · PEFT · TRL'],
          ['Serving & Speech', 'vLLM · SGLang · TensorRT-LLM · Whisper · CTranslate2'],
          ['Database', 'PostgreSQL · pgvector · Neo4j'],
          ['Infra / Tools', 'Docker · GitHub · Weights & Biases']
        ],
        linksTitle: 'Contact & Verification',
        links: [
          ['Email', 'wkdwnsals0413@gmail.com ↗', 'mailto:wkdwnsals0413@gmail.com', false],
          ['GitHub', 'github.com/wkd09 ↗', 'https://github.com/wkd09', true],
          ['LinkedIn', 'linkedin.com/in/junmin09 ↗', 'https://www.linkedin.com/in/junmin09/', true],
          ['Gotion Agent 평가 기록', 'evidence/gotion-context-eval.html ↗', './evidence/gotion-context-eval.html', false],
          ['Folio 저장소', 'github.com/Folio-Ai-project/Folio ↗', 'https://github.com/Folio-Ai-project/Folio', true]
        ]
      },
      projects: {
        gotion: {
          num: '01', cat: 'Agent & Context', name: 'Gotion Agent',
          meta: '03—05 · 팀 프로젝트', tocMeta: '03—05',
          desc: '긴 멀티턴 대화에서 이전 퀴즈와 사용자 조건이 유실되던 문제를 질문 기반 문맥 조립과 토큰 예산 분리, 실행 전 2단계 검증으로 해결했습니다.',
          metricVal: '8/15 → 13/15',
          metricSub: '답변 충족 +33.4%p<br>입력 토큰 -45.7% · 비용 -31.8%',
          tabs: [
            { id: 'overview', label: '01 Context Manager' },
            { id: 'routing', label: '02 Execution Gate' },
            { id: 'evaluation', label: '03 Evaluation' }
          ],
          spreads: [
            {
              id: 'overview', dark: false, layout: 'asym',
              folio: ['01 / Gotion Agent', 'Multi-turn Context Design', 'Agent & Context'],
              kicker: '01 — Context Manager',
              title: 'Gotion Agent',
              hed: '최근 8턴 절단으로 끊기던 퀴즈 문맥을, 질문 기반 예산 조립으로 복구하다',
              specs: [['Type', '팀 프로젝트'], ['Stack', 'Python · LangGraph']],
              narratives: [
                ['Problem', '자연어 요청을 노트 검색·답변, 퀴즈, 메모리 기능에 연결하는 Agent에서 이전 퀴즈의 2번 문제를 물으면 문항을 답변에 쓰지 못했습니다. 기존 서버는 최근 메시지 8개만 단순 절단해 보냈고, 문제·보기가 담긴 <code>result</code> 필드를 전달하지 않았습니다.'],
                ['Decision', '단순히 대화 창을 늘리면 장문 검색 결과가 토큰을 잠식합니다. <strong>현재 질문을 기준으로 과거 발화를 재선별</strong>하고, <strong>대화(2,000 tok)와 도구 결과(1,600 tok)의 예산을 분리</strong>해 사용자 조건·퀴즈는 보존하고 검색 결과만 압축했습니다.']
              ],
              ledger: [
                ['Candidate Pool', '동일 세션 최대 200건'],
                ['Budget Split', '대화 2,000 · 도구 1,600 tok'],
                ['Estimator', 'o200k_base 토크나이저']
              ],
              roleLabel: 'My Scope',
              roleText: 'Agent 파이프라인, 요청별 도구 노출 제어, Context Manager(발화 선별 · 예산 분리 · 검색 결과 압축) 구현.',
              figTitle: 'Before vs After — 문맥 조립 파이프라인',
              figLabel: 'Fig 01.1',
              svg: svgs.ko.gotionContext,
              stripsCols: 3,
              strips: [
                { accent: true, kicker: '01 · Recall Recovery', title: '퀴즈 result 필드 복구', body: '기존 최근 8턴 절단에서 빠지던 문제·보기 데이터를 현재 질문 참조 규칙으로 다시 선택합니다.' },
                { accent: false, kicker: '02 · Token Isolation', title: '검색 결과 압축 분리', body: '장문 검색 결과가 대화 이력을 밀어내지 않도록 도구 결과 예산을 1,600 tok으로 격리했습니다.' },
                { accent: false, kicker: '03 · Alignment', title: 'Planner·Answer 공유', body: '계획 수립과 최종 답변이 같은 조립 문맥을 읽어 단계 간 문맥 불일치를 줄였습니다.' }
              ],
              footnote: '예산 추정에는 <code>o200k_base</code>를, 비용 계측은 모델 반환 입력·출력·캐시 토큰을 기준으로 산정했습니다.',
              footnoteLink: { label: '평가 기록 ↗', href: './evidence/gotion-context-eval.html', ext: false }
            },
            {
              id: 'routing', dark: false, layout: 'stacked',
              folio: ['01 / Gotion Agent', 'Tool Routing & Pre-execution Gate', 'Execution Safety'],
              kicker: '01 — Execution Gate',
              title: '도구 선택과<br>계획 검증의 분리',
              files: 'agent/core/graph.py · validator.py · critic.py',
              topCols: [
                ['01 · 왜 후보를 먼저 좁혔는가', '노트 검색과 퀴즈 생성처럼 용도가 다른 도구를 매번 전부 노출하면 Planner가 도구의 용도와 실행 순서를 한꺼번에 추론해야 합니다. 요청 의도 분류와 허용 도구 범위 결정을 앞단(<code>Route → Policy</code>)으로 분리해 스키마 노이즈를 차단했습니다.'],
                ['02 · 2단계 실행 전 검증', 'LLM이 만든 계획은 바로 실행하지 않습니다. <strong>Validator</strong>가 허용 목록·필수 인자·단계 참조를 코드로 검증하고, <strong>Critic</strong>이 형식상 맞더라도 현재 의도에 어긋나는 도구 순서를 한 번 더 걸러낸 뒤에만 Executor로 넘깁니다.']
              ],
              figTitle: 'Full Control Flow — Request → Filtered Registry → Dual Verification → Execute',
              figLabel: 'Fig 01.2',
              svg: svgs.ko.gotionRouting,
              stripsCols: 3,
              strips: [
                { accent: false, kicker: 'agent/core/graph.py', title: '상태 그래프 · 도구 노출 제어', body: 'Route와 Policy 결과에 따라 Registry가 현재 요청에서 허용된 도구 스키마만 Planner에 전달합니다.' },
                { accent: true, kicker: 'agents/validator.py', title: '결정론적 코드 규칙 검증', body: '허용 도구 목록 일치 여부, 필수 인자 누락, 이전 단계 출력 참조의 정합성을 실행 전 코드로 차단합니다.' },
                { accent: true, kicker: 'agents/critic.py', title: '의도 · 순서 정합성 검토', body: '스키마 형식은 맞더라도 현재 사용자 의도에 어긋나는 도구 호출 순서를 실행 전 한 번 더 거릅니다.' }
              ],
              footnote: '도구 라우팅·검증 단계는 코드 구현으로 확인된 아키텍처이며, 별도 라우팅 단독 지표는 측정 범위에 포함하지 않았습니다.',
              footnoteLink: { label: '관련 기록 ↗', href: './evidence/gotion-context-eval.html', ext: false }
            },
            {
              id: 'evaluation', dark: true, layout: 'asym-eval',
              folio: ['01 / Gotion Agent', 'Quantitative Evaluation · 15 Multi-turn Cases', 'Benchmark'],
              kicker: '01 — Evaluation',
              title: 'Gotion Eval',
              hed: '답변 충족률은 86.7%로 끌어올리고, 입력 토큰은 45.7% 줄였습니다',
              heroStat: {
                label: 'Answer Criteria Met',
                num: '8 → 13',
                unit: '/ 15 cases (+33.4%p)',
                subs: [
                  ['-45.7%', '입력 토큰 (17.5k → 9.5k)'],
                  ['-31.8%', '답변 호출 추정 비용']
                ]
              },
              narratives: [
                ['Controlled Variable', '규칙 기반 Planner·Critic·Executor와 답변 모델(<code>gpt-4o-mini-2024-07-18</code>, temp 0)을 고정하고, <strong>답변 Tool의 대화 문맥만 교체</strong>해 효과를 분리 비교했습니다.'],
                ['Trade-off & Remaining Failures', 'p50 지연은 <code>-371 ms</code> 줄었으나 p95는 <code>+88 ms</code> 늘었습니다. 남은 실패 2건(영어 요청 한국어 응답, 저정보 반복 문맥 장황 출력)을 다음 과제로 특정했습니다.']
              ],
              ledger: [
                ['Model', 'gpt-4o-mini-2024-07-18'],
                ['Decoding', 'temperature 0 · 단일 실행'],
                ['Commits', 'be5324d → c1eb066']
              ],
              figTitle: 'Baseline vs Context Manager — 정량 지표 비교',
              figLabel: 'Fig 01.3',
              bars: [
                { label: '최종 답변 기준 충족률 (사례별 필수 사실·형식 검토)', delta: '+33.4%p (8/15 → 13/15)', before: ['개선 전', 53.3, '53.3%'], after: ['개선 후', 86.7, '86.7%'] },
                { label: '모델 보고 입력 토큰 합계', delta: '-45.7% (-8,026 tok)', before: ['개선 전', 100, '17,577'], after: ['개선 후', 54.3, '9,551'] },
                { label: '응답 지연시간 중앙값 (p50)', delta: '-371 ms (-23.2%)', before: ['개선 전', 100, '1,596 ms'], after: ['개선 후', 76.8, '1,225 ms'] }
              ],
              tables: [
                {
                  headers: ['Metric', 'Before', 'After', 'Delta'],
                  rows: [
                    { cls: 'emph', cells: [['최종 답변 기준 충족', ''], ['8 / 15', 'num'], ['13 / 15', 'num acc'], ['+5 cases', 'num acc']] },
                    { cls: '', cells: [['입력 토큰 합계', ''], ['17,577', 'num'], ['9,551', 'num'], ['-45.7%', 'num']] },
                    { cls: '', cells: [['입력 + 출력 토큰 합계', ''], ['20,469', 'num'], ['12,453', 'num'], ['-39.2%', 'num']] },
                    { cls: '', cells: [['답변 호출 추정 비용', ''], ['$0.003921', 'num'], ['$0.002675', 'num'], ['-31.8%', 'num']] },
                    { cls: '', cells: [['지연시간 p50 / p95', ''], ['1,596 / 7,683 ms', 'num'], ['1,225 / 7,771 ms', 'num'], ['-371 / +88 ms', 'num']] }
                  ]
                }
              ],
              stripsCols: 2,
              strips: [
                { accent: true, kicker: 'Remaining Failure 01', title: '언어 지시 불일치', body: '영어 답변을 요청한 멀티턴 사례에서 문맥은 복구됐으나 최종 응답을 한국어로 생성한 실패 1건이 남았습니다.' },
                { accent: false, kicker: 'Remaining Failure 02', title: '저정보 반복 문맥의 장황 출력', body: '정보량이 낮은 반복 발화가 포함된 사례에서 불필요하게 긴 답변을 출력해 형식 기준을 벗어나며 p95에 영향을 줬습니다.' }
              ],
              footnote: '고정 15건 전후 각 1회 실행(기준 <code>be5324d</code> → 개선 <code>c1eb066</code>). 실제 DB 검색·LLM Planner 제외. 비용은 답변 호출 추정치이며 운영 성능·재현성은 별도 검증 필요.',
              footnoteLink: { label: '원본 요약 ↗', href: './evidence/gotion-context-eval.html', ext: false }
            }
          ]
        },

        folio: {
          num: '02', cat: 'Document AI & Backend', name: 'Folio',
          meta: '06—07 · 팀 프로젝트', tocMeta: '06—07',
          desc: 'PDF(pdfplumber)와 이미지(EasyOCR)의 상이한 추출 결과를 단일 좌표 토큰 계약으로 통합하고, 독립적인 3종 세부 분석을 스레드 병렬 실행으로 분리했습니다.',
          metricVal: '단일 토큰 계약',
          metricSub: 'PDF·이미지 공통 블록 변환<br>세부 분석 3종 병렬 취합',
          tabs: [
            { id: 'overview', label: '01 Document Contract' },
            { id: 'parallel', label: '02 Parallel Execution' }
          ],
          spreads: [
            {
              id: 'overview', dark: false, layout: 'asym',
              folio: ['02 / Folio', 'PDF & Image Input Normalization', 'Document AI'],
              kicker: '02 — Document Contract',
              title: 'Folio',
              hed: 'PDF와 이미지의 상이한 추출 결과를 단일 좌표 토큰 계약으로 통합하다',
              specs: [['Type', '팀 프로젝트'], ['Stack', 'FastAPI · Pydantic · pdfplumber · EasyOCR']],
              narratives: [
                ['Problem', '포트폴리오 문서를 분석할 때 PDF는 <code>pdfplumber</code>, 이미지는 <code>EasyOCR</code>로 텍스트를 추출합니다. 출력 형식이 달라 그대로 넘기면 후속 분석 프롬프트와 파이프라인이 파일 형식마다 분기됩니다.'],
                ['Resolution', '입력 경계에서 두 추출 결과를 <strong>페이지 번호 + 텍스트 + bbox 좌표</strong>의 공통 토큰 목록으로 정규화했습니다. 이후 동일한 블록 변환기(<code>_tokens_to_blocks</code>)와 Pydantic 응답 모델로 연결해 포맷 종속성을 제거했습니다.']
              ],
              ledger: [
                ['PDF Extractor', 'pdfplumber (텍스트·좌표)'],
                ['Image OCR', 'EasyOCR (텍스트·bbox)'],
                ['Schema Layer', 'Pydantic 구조화 응답']
              ],
              roleLabel: 'My Scope',
              roleText: 'AI Server / Backend 문서 입력 정규화, 분석 프롬프트, Pydantic 응답 스키마 및 API 연동 참여.',
              figTitle: 'Normalization Boundary — Multi-format → Page Tokens → Layout Blocks',
              figLabel: 'Fig 02.1',
              svg: svgs.ko.folioContract,
              rawCodes: [
                ['Input — Synthetic Page Tokens', `{ "page": 1, "tokens": [\n  { "text": "API",    "bbox": [48, 24, 75, 40] },\n  { "text": "Design", "bbox": [82, 24, 132, 40] }\n]}`],
                ['Output — Public Function Result', `[{\n  "block_id": 0,\n  "text": "API Design"\n}]`]
              ],
              stripsCols: 3,
              strips: [
                { accent: true, kicker: '01 · Format Decoupling', title: '추출 엔진 분기 격리', body: 'PDF와 이미지의 차이를 전처리 경계에서 흡수해 후속 분석 프롬프트는 단일 입력만 읽습니다.' },
                { accent: false, kicker: '02 · Spatial Grouping', title: '좌표 기반 블록 병합', body: '<code>_tokens_to_blocks</code>가 인접한 <code>bbox</code> 토큰을 문맥 단위의 레이아웃 블록으로 묶습니다.' },
                { accent: false, kicker: '03 · Output Contract', title: 'Pydantic 형식 보장', body: 'LLM 응답을 Pydantic 모델로 검증해 API 소비자가 일관된 키 구조를 받도록 제한합니다.' }
              ],
              footnote: '공개 함수 <code>_tokens_to_blocks</code>의 좌표 그룹화 동작을 가상 토큰으로 확인했습니다. OCR 정확도·LLM 사실성은 별도 검증 대상입니다.',
              footnoteLink: { label: 'pipeline.py ↗', href: 'https://github.com/Folio-Ai-project/Folio/blob/main/ai_server/engines/pipeline.py', ext: true }
            },
            {
              id: 'parallel', dark: false, layout: 'stacked',
              folio: ['02 / Folio', 'Dependency-aware Parallel Pipeline', 'Fan-out / Fan-in'],
              kicker: '02 — Parallel Execution',
              title: '핵심 분석은 순차로,<br>세부 분석은 병렬로',
              files: 'ai_server/engines/pipeline.py',
              topCols: [
                ['01 · 의존성 기반 실행 분리', '<strong>회사 추천 · 포트폴리오 리뷰 · 성장 로드맵</strong>은 모두 구조화된 포트폴리오와 핵심 분석 결과를 읽지만, 서로의 출력은 요구하지 않습니다. 핵심 분석까지만 순차 실행한 뒤 3개 작업을 작업 스레드에 동시 제출해 하나의 <code>consulting</code> 응답으로 취합했습니다.'],
                ['02 · 현재 경계와 후속 과제', '현재 구조는 세 작업이 모두 끝날 때까지 대기하며(All-Wait Join), 일부만 성공했을 때 부분 응답을 반환하는 경로는 없습니다. 동일 조건 순차 대비 지연 계측과 부분 실패 허용을 후속 과제로 정리했습니다.']
              ],
              figTitle: 'Execution DAG — Sequential Core → 3-Lane Parallel Workers → Unified Consulting Response',
              figLabel: 'Fig 02.2',
              svg: svgs.ko.folioParallel,
              stripsCols: 3,
              strips: [
                { accent: true, kicker: 'Output Key 01', title: 'recommended_companies', body: '구조화된 포트폴리오와 핵심 분석 요약을 바탕으로 적합 기업 후보를 독립 스레드에서 생성합니다.' },
                { accent: true, kicker: 'Output Key 02', title: 'portfolio_review', body: '동일한 핵심 분석 문맥을 읽어 항목별 강점과 보완 포인트를 병렬로 작성합니다.' },
                { accent: false, kicker: 'Output Key 03 · Boundary', title: 'roadmap & All-Wait Join', body: '성장 로드맵까지 3건이 모두 완료되면 <code>consulting</code>으로 병합합니다. 부분 성공 반환은 후속 과제입니다.' }
              ],
              footnote: '공개 코드 구현에서 확인한 실행 구조입니다. 동일 조건의 순차 대비 지연시간 단축 폭은 별도 계측이 필요합니다.',
              footnoteLink: { label: 'Folio 저장소 ↗', href: 'https://github.com/Folio-Ai-project/Folio', ext: true }
            }
          ]
        },

        chigo: {
          num: '03', cat: 'Speech AI & Optimization', name: 'chi-go',
          meta: '08—09 · 팀 프로젝트', tocMeta: '08—09',
          desc: '짧은 한국어 골프 음성 명령의 오인식을 줄이기 위해 조건부 재인식과 확인 경계를 설계하고, 요청 내 Encoder 캐시 및 구조 축소 실험을 계측했습니다.',
          metricVal: 'p95 -35.1%',
          metricSub: '정확도 31/37 유지 (CPU INT8)<br>구조 축소 3종 실험 후 기각 판단',
          tabs: [
            { id: 'overview', label: '01 Speech Pipeline' },
            { id: 'evaluation', label: '02 CPU Benchmark' }
          ],
          spreads: [
            {
              id: 'overview', dark: false, layout: 'asym',
              folio: ['03 / chi-go', 'Korean Voice Command & Safety Boundary', 'Speech AI'],
              kicker: '03 — Speech Pipeline',
              title: 'chi-go',
              hed: '짧은 골프 발화의 오인식을 막기 위해 조건부 재인식과 확인 경계를 설계하다',
              pullQuote: { main: '“2타” <span class="pq-arrow">→</span> “있다”', sub: '짧은 한국어 발화 오인식이 그대로 저장되면 경기 기록이 오염됩니다.' },
              narratives: [
                ['Conditional Retry & Boundary', '1차 전사에서 명령을 찾지 못할 때만 <strong>한국어 수사 문맥 프롬프트</strong>를 더해 1회 재인식합니다. 발음 보정 시 원문과 보정 이력을 남기고, 음성 API는 확정 저장이 아닌 <strong>사용자 확인 후보</strong>만 반환하도록 책임을 분리했습니다.']
              ],
              ledger: [
                ['Frontend VAD', 'Silero VAD + Mel 특징'],
                ['Retry Policy', '미검출 시 수사 프롬프트 1회'],
                ['Audit Trail', '원문 + 발음 보정 방법 기록']
              ],
              roleLabel: 'My Scope',
              roleText: 'FastAPI 음성 명령 API, Whisper 전사 파이프라인, 점수 명령 해석 · 조건부 재인식, CPU 추론 계측 구현.',
              figTitle: 'Signal Flow — VAD → Whisper → Conditional Retry → Confirmation Boundary',
              figLabel: 'Fig 03.1',
              svg: svgs.ko.chigoSignal,
              stripsCols: 3,
              strips: [
                { accent: false, kicker: '01 · Audio Gate', title: '유효 발화 구간만 전달', body: 'Silero VAD로 무음 구간을 잘라내고 Whisper 입력용 Mel 스펙트로그램 특징을 생성합니다.' },
                { accent: true, kicker: '02 · Smart Retry', title: '필요할 때만 1회 재인식', body: '명령 미검출 시에만 한국어 수사 문맥을 붙여 재전사하고, Encoder 출력을 재사용해 지연을 줄입니다.' },
                { accent: false, kicker: '03 · Human-in-the-loop', title: '오인식 기록 오염 차단', body: '허용 명령·인자 검증 후에도 바로 저장하지 않고 확인 후보만 반환해 최종 확정은 사용자가 결정합니다.' }
              ],
              footnote: '음성 API는 확인 후보를 반환하는 책임까지만 담당하며, 경기 점수 확정은 별도 확인 단계에서 처리합니다.',
              footnoteLink: { label: '최적화 실험 보기 →', href: '#project-chigo/evaluation', ext: false }
            },
            {
              id: 'evaluation', dark: true, layout: 'asym-eval',
              folio: ['03 / chi-go', 'Whisper Encoder Cache & Pruning Experiments', 'CPU Benchmark'],
              kicker: '03 — Inference Benchmark',
              title: 'chi-go',
              hed: '요청 내 Encoder 캐시로 정확도 손실 없이 CPU p95 지연을 35.1% 단축하다',
              heroStat: {
                label: 'CPU API Tail Latency (p95)',
                num: '-35.1%',
                unit: '4,069 → 2,640 ms',
                subs: [
                  ['31 / 37', '명령·인자 일치 유지'],
                  ['3종 기각', 'FFN · 채널 · 블록 축소']
                ]
              },
              narratives: [
                ['Adopted — In-request Encoder Cache', '재인식은 프롬프트만 달라질 뿐 Mel 음향 입력이 동일합니다. 모델과 Mel이 일치할 때만 같은 요청의 Encoder 출력을 재사용해 <strong>정확도 손실 없이 p95를 1,429 ms 단축</strong>했습니다.'],
                ['Rejected — Aggressive Structure Pruning', 'FFN 폭·채널·블록 축소는 명령 일치가 <code>11/37</code>, <code>0/37</code>로 붕괴해 서비스 미적용을 결정했고, 인접 시간 특징 평균(<code>1,500→750</code>)만 후속 후보로 보존했습니다.']
              ],
              figTitle: 'Exp A — CPU 명령 API (CTranslate2 INT8 · 111 Local Requests)',
              figLabel: 'Fig 03.2',
              bars: [
                { label: '꼬리 지연시간 (p95) — 정확도 31/37 유지하며 1,429 ms 단축', delta: '-35.1%', before: ['30초 기준선', 100, '4,069 ms'], after: ['+ Encoder 캐시', 64.9, '2,640 ms'] }
              ],
              tables: [
                {
                  headers: ['Condition', 'Match', 'p50', 'p95', 'Decision'],
                  rows: [
                    { cls: '', cells: [['30초 기준선', ''], ['31 / 37', 'num'], ['1,700 ms', 'num'], ['4,069 ms', 'num'], ['기준선', 'num']] },
                    { cls: 'emph', cells: [['30초 + 요청 내 Encoder 캐시', ''], ['31 / 37', 'num acc'], ['1,585 ms', 'num'], ['2,640 ms', 'num acc'], ['채택', 'num acc']] },
                    { cls: 'dim', cells: [['5초 입력 + 미검출 시 30초 재인식', ''], ['28 / 37', 'num'], ['459 ms', 'num'], ['2,111 ms', 'num'], ['정확도 하락', 'num']] }
                  ]
                },
                {
                  captionTitle: 'Exp B — Whisper small 구조 축소 (PyTorch FP32 · 재학습 없음)',
                  captionFig: 'Encoder Only',
                  headers: ['Condition', 'Encoder p50', 'Match', 'Decision'],
                  rows: [
                    { cls: '', cells: [['원본 구조', ''], ['530.1 ms', 'num'], ['27 / 37', 'num'], ['기준선', 'num']] },
                    { cls: 'emph', cells: [['인접 시간 특징 평균 · 1,500 → 750', ''], ['282.1 ms', 'num acc'], ['29 / 37', 'num acc'], ['후속 후보', 'num acc']] },
                    { cls: 'dim', cells: [['FFN 폭 축소 · 3,072 → 2,048', ''], ['439.8 ms', 'num'], ['11 / 37', 'num'], ['기각', 'num']] },
                    { cls: 'dim', cells: [['채널 512 / 블록 8개 · 각각 축소', ''], ['351.6 / 358.4 ms', 'num'], ['각 0 / 37', 'num'], ['기각', 'num']] }
                  ]
                }
              ],
              stripsCols: 2,
              strips: [
                { accent: true, kicker: 'Service Adopted', title: '요청 내 Encoder 캐시 (p95 -35.1%)', body: '모델·Mel 일치 시 음향 표현만 재사용해 정확도 31/37을 그대로 지키며 꼬리 지연을 1,429 ms 줄였습니다.' },
                { accent: false, kicker: 'Next Candidate', title: '시간축 인접 특징 평균 (1,500 → 750)', body: '재학습 없이 Encoder p50을 530.1 → 282.1 ms로 줄이며 29/37을 유지해 후속 검증 후보로 남겼습니다.' }
              ],
              footnote: 'Exp A: 합성 명령 37개×3회(로컬 FastAPI 111건). Exp B: 명령 일치 37건, 지연 6발화×3회(같은 Decoder). 두 비교는 환경·범위가 다르며 실제 화자·야외 소음 검증은 별도 필요.'
            }
          ]
        }
      }
    },

    en: {
      brand: 'PORTFOLIO 2026',
      nav: { index: 'Index', stack: 'Stack', contact: 'Contact' },
      back: '← Index',
      pagerPrev: 'Previous project',
      pagerNext: 'Next project',
      pagerIndex: 'Back to Index',
      footerLeft: 'Junmin Jang · AI Engineering Portfolio (2026)',
      footerRight: 'AI SYSTEMS · AGENT · SPEECH',
      metaDescription: 'Junmin Jang’s AI engineering portfolio: Gotion Agent context control, Folio document normalization & parallel pipeline, and chi-go speech inference optimization.',
      docTitleHome: 'Junmin Jang — AI Engineering Portfolio',
      cover: {
        reg: 'Selected Engineering Case Studies · 01—03',
        wordmark: 'portfolio',
        statement: 'I design multi-turn agent context and turn unstructured documents and speech inference into measurable API boundaries.',
        authorName: 'Junmin Jang',
        authorEn: 'AI Engineer · Backend & Inference',
        contacts: [
          { label: 'wkdwnsals0413@gmail.com', href: 'mailto:wkdwnsals0413@gmail.com', ext: false },
          { label: 'github.com/wkd09', href: 'https://github.com/wkd09', ext: true },
          { label: 'linkedin.com/in/junmin09', href: 'https://www.linkedin.com/in/junmin09/', ext: true }
        ]
      },
      index: {
        topLeft: '02 / Index', topCenter: 'Junmin Jang', topRight: 'Overview',
        title: 'Index',
        intro: 'I decompose problems into hypotheses and metrics, keeping only architectures backed by experiments.<br>All three projects apply the same lens: <strong>input normalization · inference efficiency · pre-execution verification</strong>.',
        cta: 'Open case study ↗',
        stackStrip: 'Python · FastAPI · Pydantic · LangGraph · Whisper · CTranslate2 · PostgreSQL / pgvector'
      },
      colophon: {
        topLeft: '10 / Colophon', topCenter: 'Junmin Jang / 장준민', topRight: 'Stack & Links',
        kicker: 'Engineering Principles',
        heading: 'Building measurable<br>AI systems.',
        lead: 'Rather than treating model calls as black boxes, I focus on the boundaries where systems drift: input normalization, context control, pre-execution gates, and inference measurement.',
        principles: [
          ['01 — Controlled Single-Variable Evidence', 'Both context selection (Gotion) and Encoder caching (chi-go) isolated one variable to quantify accuracy, token, and latency trade-offs.'],
          ['02 — Explicit Boundary Contracts', 'Unified page tokens (Folio), filtered tool registries (Gotion), and confirmation candidates (chi-go) isolate failures behind strict schemas.'],
          ['03 — Documented Rejections', 'Accuracy-breaking cuts like aggressive Whisper pruning are rejected from production with recorded evidence so decisions stay reproducible.']
        ],
        stackTitle: 'Technical Stack',
        stack: [
          ['Languages', 'Python'],
          ['Backend', 'FastAPI · Pydantic'],
          ['LLM / Agent', 'LangGraph · Hugging Face Transformers · PEFT · TRL'],
          ['Serving & Speech', 'vLLM · SGLang · TensorRT-LLM · Whisper · CTranslate2'],
          ['Database', 'PostgreSQL · pgvector · Neo4j'],
          ['Infra / Tools', 'Docker · GitHub · Weights & Biases']
        ],
        linksTitle: 'Contact & Verification',
        links: [
          ['Email', 'wkdwnsals0413@gmail.com ↗', 'mailto:wkdwnsals0413@gmail.com', false],
          ['GitHub', 'github.com/wkd09 ↗', 'https://github.com/wkd09', true],
          ['LinkedIn', 'linkedin.com/in/junmin09 ↗', 'https://www.linkedin.com/in/junmin09/', true],
          ['Gotion Evaluation Summary', 'evidence/gotion-context-eval.html ↗', './evidence/gotion-context-eval.html', false],
          ['Folio Repository', 'github.com/Folio-Ai-project/Folio ↗', 'https://github.com/Folio-Ai-project/Folio', true]
        ]
      },
      projects: {
        gotion: {
          num: '01', cat: 'Agent & Context', name: 'Gotion Agent',
          meta: '03—05 · Team project', tocMeta: '03—05',
          desc: 'Recovered dropped quiz context and user constraints in long multi-turn chats via query-based selection, split token budgets, and a two-stage pre-execution gate.',
          metricVal: '8/15 → 13/15',
          metricSub: 'Pass rate +33.4%p<br>Input tokens -45.7% · Cost -31.8%',
          tabs: [
            { id: 'overview', label: '01 Context Manager' },
            { id: 'routing', label: '02 Execution Gate' },
            { id: 'evaluation', label: '03 Evaluation' }
          ],
          spreads: [
            {
              id: 'overview', dark: false, layout: 'asym',
              folio: ['01 / Gotion Agent', 'Multi-turn Context Design', 'Agent & Context'],
              kicker: '01 — Context Manager',
              title: 'Gotion Agent',
              hed: 'Restoring dropped quiz context by replacing 8-turn truncation with split budgets',
              specs: [['Type', 'Team project'], ['Stack', 'Python · LangGraph']],
              narratives: [
                ['Problem', 'In an agent connecting natural-language requests to notes, quizzes, and memory, asking about question #2 from a prior quiz failed. The legacy server kept only the last 8 messages trimmed to 1,000 characters and dropped the <code>result</code> field containing quiz items.'],
                ['Decision', 'Widening the window lets verbose search outputs crowd out constraints. I <strong>re-selected prior turns using the current query</strong> and <strong>split budgets for chat (2,000 tok) and tool output (1,600 tok)</strong> to preserve constraints while compressing search results.']
              ],
              ledger: [
                ['Candidate Pool', 'Up to 200 turns / session'],
                ['Budget Split', 'Chat 2,000 · Tool 1,600 tok'],
                ['Estimator', 'o200k_base tokenizer']
              ],
              roleLabel: 'My Scope',
              roleText: 'Agent pipeline, per-request tool exposure control, and Context Manager (turn selection, split budgets, tool-output compression).',
              figTitle: 'Before vs After — Context Assembly Pipeline',
              figLabel: 'Fig 01.1',
              svg: svgs.en.gotionContext,
              stripsCols: 3,
              strips: [
                { accent: true, kicker: '01 · Recall Recovery', title: 'Quiz result recovery', body: 'Recovers quiz questions and choices dropped by 8-turn truncation using explicit reference cues.' },
                { accent: false, kicker: '02 · Token Isolation', title: 'Isolated tool compression', body: 'Caps tool payloads at 1,600 tokens so long search results cannot evict prior conversation turns.' },
                { accent: false, kicker: '03 · Alignment', title: 'Shared Planner & Answer', body: 'Both planning and final answering read the same assembled context, reducing cross-stage drift.' }
              ],
              footnote: 'Token budgets are estimated with <code>o200k_base</code>. Cost uses model-reported input, output, and cached tokens.',
              footnoteLink: { label: 'Eval record ↗', href: './evidence/gotion-context-eval.html', ext: false }
            },
            {
              id: 'routing', dark: false, layout: 'stacked',
              folio: ['01 / Gotion Agent', 'Tool Routing & Pre-execution Gate', 'Execution Safety'],
              kicker: '01 — Execution Gate',
              title: 'Separating tool scope<br>from plan verification',
              files: 'agent/core/graph.py · validator.py · critic.py',
              topCols: [
                ['01 · Why narrow tools upfront?', 'Passing unrelated schemas such as note search and quiz generation forces the Planner to infer both tool purpose and sequencing at once. Separating intent routing and allow-listing (<code>Route → Policy</code>) cuts schema noise before planning.'],
                ['02 · Two-stage pre-execution gate', 'LLM plans never execute directly. <strong>Validator</strong> checks allow-lists, required arguments, and step references in code; <strong>Critic</strong> adds an intent-alignment pass before anything reaches the Executor.']
              ],
              figTitle: 'Full Control Flow — Request → Filtered Registry → Dual Verification → Execute',
              figLabel: 'Fig 01.2',
              svg: svgs.en.gotionRouting,
              stripsCols: 3,
              strips: [
                { accent: false, kicker: 'agent/core/graph.py', title: 'State graph & tool filtering', body: 'Route and Policy restrict Registry so only permitted tool schemas are forwarded to the Planner.' },
                { accent: true, kicker: 'agents/validator.py', title: 'Deterministic code checks', body: 'Blocks invalid allow-list entries, missing required arguments, and broken step references before execution.' },
                { accent: true, kicker: 'agents/critic.py', title: 'Intent & ordering review', body: 'Catches schema-valid plans whose tool call order still contradicts the current user request.' }
              ],
              footnote: 'Routing and dual-gate stages are verified in source code; standalone routing accuracy metrics were outside this evaluation scope.',
              footnoteLink: { label: 'Related record ↗', href: './evidence/gotion-context-eval.html', ext: false }
            },
            {
              id: 'evaluation', dark: true, layout: 'asym-eval',
              folio: ['01 / Gotion Agent', 'Quantitative Evaluation · 15 Multi-turn Cases', 'Benchmark'],
              kicker: '01 — Evaluation',
              title: 'Gotion Eval',
              hed: 'Pass rate rose to 86.7% while cutting input tokens by 45.7%',
              heroStat: {
                label: 'Answer Criteria Met',
                num: '8 → 13',
                unit: '/ 15 cases (+33.4%p)',
                subs: [
                  ['-45.7%', 'Input tokens (17.5k → 9.5k)'],
                  ['-31.8%', 'Est. answer-call cost']
                ]
              },
              narratives: [
                ['Controlled Variable', 'With the rule-based Planner, Critic, Executor, and answer model (<code>gpt-4o-mini-2024-07-18</code>, temp 0) held constant, <strong>only the context passed to the answer tool changed</strong>.'],
                ['Trade-off & Remaining Failures', 'Median latency dropped <code>-371 ms</code> while p95 rose <code>+88 ms</code>. Two failures remained: replying in Korean to an English request, and verbose output on repetitive low-info text.']
              ],
              ledger: [
                ['Model', 'gpt-4o-mini-2024-07-18'],
                ['Decoding', 'temperature 0 · single run'],
                ['Commits', 'be5324d → c1eb066']
              ],
              figTitle: 'Baseline vs Context Manager — Controlled Metrics',
              figLabel: 'Fig 01.3',
              bars: [
                { label: 'Answer criteria pass rate (required facts & format)', delta: '+33.4%p (8/15 → 13/15)', before: ['Before', 53.3, '53.3%'], after: ['After', 86.7, '86.7%'] },
                { label: 'Model-reported input token total', delta: '-45.7% (-8,026 tok)', before: ['Before', 100, '17,577'], after: ['After', 54.3, '9,551'] },
                { label: 'Median response latency (p50)', delta: '-371 ms (-23.2%)', before: ['Before', 100, '1,596 ms'], after: ['After', 76.8, '1,225 ms'] }
              ],
              tables: [
                {
                  headers: ['Metric', 'Before', 'After', 'Delta'],
                  rows: [
                    { cls: 'emph', cells: [['Final answers meeting criteria', ''], ['8 / 15', 'num'], ['13 / 15', 'num acc'], ['+5 cases', 'num acc']] },
                    { cls: '', cells: [['Input tokens total', ''], ['17,577', 'num'], ['9,551', 'num'], ['-45.7%', 'num']] },
                    { cls: '', cells: [['Input + output tokens total', ''], ['20,469', 'num'], ['12,453', 'num'], ['-39.2%', 'num']] },
                    { cls: '', cells: [['Est. answer-call cost', ''], ['$0.003921', 'num'], ['$0.002675', 'num'], ['-31.8%', 'num']] },
                    { cls: '', cells: [['Latency p50 / p95', ''], ['1,596 / 7,683 ms', 'num'], ['1,225 / 7,771 ms', 'num'], ['-371 / +88 ms', 'num']] }
                  ]
                }
              ],
              stripsCols: 2,
              strips: [
                { accent: true, kicker: 'Remaining Failure 01', title: 'Language directive mismatch', body: 'Context was recovered for an English multi-turn query, yet the final answer was still generated in Korean.' },
                { accent: false, kicker: 'Remaining Failure 02', title: 'Verbose repetitive-text reply', body: 'A low-information repetitive transcript triggered an overly long reply, failing format checks and nudging p95 upward.' }
              ],
              footnote: 'Single run of 15 fixed cases (<code>be5324d</code> → <code>c1eb066</code>). Excludes live DB retrieval and LLM Planner. Estimated cost reflects answer calls only.',
              footnoteLink: { label: 'Summary ↗', href: './evidence/gotion-context-eval.html', ext: false }
            }
          ]
        },

        folio: {
          num: '02', cat: 'Document AI & Backend', name: 'Folio',
          meta: '06—07 · Team project', tocMeta: '06—07',
          desc: 'Normalized divergent PDF (pdfplumber) and image (EasyOCR) outputs into a single coordinate-token contract and overlapped 3 independent detail analyses with worker threads.',
          metricVal: 'Unified Contract',
          metricSub: 'PDF/image shared layout blocks<br>3 parallel detail workers',
          tabs: [
            { id: 'overview', label: '01 Document Contract' },
            { id: 'parallel', label: '02 Parallel Execution' }
          ],
          spreads: [
            {
              id: 'overview', dark: false, layout: 'asym',
              folio: ['02 / Folio', 'PDF & Image Input Normalization', 'Document AI'],
              kicker: '02 — Document Contract',
              title: 'Folio',
              hed: 'Unifying divergent PDF and image extractors under one coordinate-token contract',
              specs: [['Type', 'Team project'], ['Stack', 'FastAPI · Pydantic · pdfplumber · EasyOCR']],
              narratives: [
                ['Problem', 'Portfolio uploads run through <code>pdfplumber</code> for PDFs and <code>EasyOCR</code> for images. Forwarding incompatible raw outputs leaks file-format branches into downstream prompts and analysis pipelines.'],
                ['Resolution', 'At ingestion, both extractors normalize into shared <strong>page + text + bbox</strong> tokens, feeding the same <code>_tokens_to_blocks</code> grouper and Pydantic response models.']
              ],
              ledger: [
                ['PDF Extractor', 'pdfplumber (text & coords)'],
                ['Image OCR', 'EasyOCR (text & bbox)'],
                ['Schema Layer', 'Pydantic structured output']
              ],
              roleLabel: 'My Scope',
              roleText: 'AI Server / Backend document normalization, analysis prompts, Pydantic response schemas, and API integration.',
              figTitle: 'Normalization Boundary — Multi-format → Page Tokens → Layout Blocks',
              figLabel: 'Fig 02.1',
              svg: svgs.en.folioContract,
              rawCodes: [
                ['Input — Synthetic Page Tokens', `{ "page": 1, "tokens": [\n  { "text": "API",    "bbox": [48, 24, 75, 40] },\n  { "text": "Design", "bbox": [82, 24, 132, 40] }\n]}`],
                ['Output — Public Function Result', `[{\n  "block_id": 0,\n  "text": "API Design"\n}]`]
              ],
              stripsCols: 3,
              strips: [
                { accent: true, kicker: '01 · Format Decoupling', title: 'Isolate extractor quirks', body: 'PDF and image differences stay at the parsing boundary so downstream prompts read one format.' },
                { accent: false, kicker: '02 · Spatial Grouping', title: 'Coordinate block merge', body: '<code>_tokens_to_blocks</code> merges adjacent <code>bbox</code> tokens into contextual layout blocks.' },
                { accent: false, kicker: '03 · Output Contract', title: 'Pydantic schema guard', body: 'Validates LLM responses against strict keys and types for consistent API consumers.' }
              ],
              footnote: 'Coordinate grouping in <code>_tokens_to_blocks</code> was verified with synthetic tokens. OCR accuracy and LLM factuality require separate evaluation.',
              footnoteLink: { label: 'pipeline.py ↗', href: 'https://github.com/Folio-Ai-project/Folio/blob/main/ai_server/engines/pipeline.py', ext: true }
            },
            {
              id: 'parallel', dark: false, layout: 'stacked',
              folio: ['02 / Folio', 'Dependency-aware Parallel Pipeline', 'Fan-out / Fan-in'],
              kicker: '02 — Parallel Execution',
              title: 'Sequential core,<br>parallel detail passes',
              files: 'ai_server/engines/pipeline.py',
              topCols: [
                ['01 · Dependency-aware split', '<strong>Company fit, portfolio review, and growth roadmap</strong> all depend on the structured portfolio and core analysis, not on each other. Running the core sequentially and overlapping those 3 calls via worker threads merges cleanly into one <code>consulting</code> response.'],
                ['02 · Boundary & next steps', 'The current pipeline uses an All-Wait Join without a partial-success fallback path. Controlled sequential-vs.-parallel latency benchmarks and partial-failure handling remain future work.']
              ],
              figTitle: 'Execution DAG — Sequential Core → 3-Lane Parallel Workers → Unified Consulting Response',
              figLabel: 'Fig 02.2',
              svg: svgs.en.folioParallel,
              stripsCols: 3,
              strips: [
                { accent: true, kicker: 'Output Key 01', title: 'recommended_companies', body: 'Generates matching company suggestions in an independent thread using the core analysis.' },
                { accent: true, kicker: 'Output Key 02', title: 'portfolio_review', body: 'Reads the same core context to produce section-level strengths and gaps concurrently.' },
                { accent: false, kicker: 'Output Key 03 · Boundary', title: 'roadmap & All-Wait Join', body: 'Merges all 3 outputs into <code>consulting</code> once complete; partial success is not yet supported.' }
              ],
              footnote: 'Execution graph verified in public source code; matched sequential-vs.-parallel latency deltas are unpublished without baseline logs.',
              footnoteLink: { label: 'Folio Repo ↗', href: 'https://github.com/Folio-Ai-project/Folio', ext: true }
            }
          ]
        },

        chigo: {
          num: '03', cat: 'Speech AI & Optimization', name: 'chi-go',
          meta: '08—09 · Team project', tocMeta: '08—09',
          desc: 'Mitigated short Korean golf command misrecognitions with conditional retry and confirmation boundaries, then measured in-request Encoder caching and pruning trade-offs.',
          metricVal: 'p95 -35.1%',
          metricSub: '31/37 accuracy intact (CPU INT8)<br>3 pruned variants rejected',
          tabs: [
            { id: 'overview', label: '01 Speech Pipeline' },
            { id: 'evaluation', label: '02 CPU Benchmark' }
          ],
          spreads: [
            {
              id: 'overview', dark: false, layout: 'asym',
              folio: ['03 / chi-go', 'Korean Voice Command & Safety Boundary', 'Speech AI'],
              kicker: '03 — Speech Pipeline',
              title: 'chi-go',
              hed: 'Stopping short Korean golf misrecognitions with conditional retry and confirmation boundaries',
              pullQuote: { main: '“2타” <span class="pq-arrow">→</span> “있다”', sub: 'If a misrecognized short Korean numeral commits automatically, the match scorecard becomes corrupted.' },
              narratives: [
                ['Conditional Retry & Boundary', 'Only when pass-1 misses a valid command does the pipeline append a <strong>Korean numeral context prompt</strong> and retry once. Pronunciation fixes keep raw transcripts and audit logs, and the API returns <strong>confirmation candidates</strong> rather than committing scores directly.']
              ],
              ledger: [
                ['Frontend VAD', 'Silero VAD + Mel features'],
                ['Retry Policy', '1× numeral prompt on miss'],
                ['Audit Trail', 'Raw text + correction method']
              ],
              roleLabel: 'My Scope',
              roleText: 'FastAPI voice command API, Whisper transcription pipeline, score parsing, conditional retry, and CPU inference benchmarking.',
              figTitle: 'Signal Flow — VAD → Whisper → Conditional Retry → Confirmation Boundary',
              figLabel: 'Fig 03.1',
              svg: svgs.en.chigoSignal,
              stripsCols: 3,
              strips: [
                { accent: false, kicker: '01 · Audio Gate', title: 'Forward active speech only', body: 'Silero VAD strips silence and noise before extracting Whisper Mel spectrogram features.' },
                { accent: true, kicker: '02 · Smart Retry', title: 'Retry once only on miss', body: 'Appends Korean numeral context on command miss and reuses the Encoder output to save latency.' },
                { accent: false, kicker: '03 · Human-in-the-loop', title: 'Prevent corrupted scorecards', body: 'Returns validated candidates for explicit user confirmation instead of silently committing scores.' }
              ],
              footnote: 'The voice API stops at returning confirmation candidates; final score commits live in a separate app step.',
              footnoteLink: { label: 'View CPU benchmark →', href: '#project-chigo/evaluation', ext: false }
            },
            {
              id: 'evaluation', dark: true, layout: 'asym-eval',
              folio: ['03 / chi-go', 'Whisper Encoder Cache & Pruning Experiments', 'CPU Benchmark'],
              kicker: '03 — Inference Benchmark',
              title: 'chi-go',
              hed: 'Cutting CPU p95 latency by 35.1% with zero accuracy loss via Encoder caching',
              heroStat: {
                label: 'CPU API Tail Latency (p95)',
                num: '-35.1%',
                unit: '4,069 → 2,640 ms',
                subs: [
                  ['31 / 37', 'Command match intact'],
                  ['3 Rejected', 'FFN · channel · block cuts']
                ]
              },
              narratives: [
                ['Adopted — In-request Encoder Cache', 'Retries alter only the Decoder prompt while the Mel spectrogram stays identical. Reusing the in-request Encoder output when model and Mel match <strong>cut p95 by 1,429 ms with zero accuracy loss</strong>.'],
                ['Rejected — Aggressive Structure Pruning', 'FFN, channel, and block cuts collapsed match accuracy to <code>11/37</code> and <code>0/37</code> without retraining and were rejected; only time-frame averaging (<code>1,500→750</code>) stayed a future candidate.']
              ],
              figTitle: 'Exp A — CPU Command API (CTranslate2 INT8 · 111 Local Requests)',
              figLabel: 'Fig 03.2',
              bars: [
                { label: 'Tail latency (p95) — 1,429 ms saved at identical 31/37 match', delta: '-35.1%', before: ['30s Baseline', 100, '4,069 ms'], after: ['+ Encoder Cache', 64.9, '2,640 ms'] }
              ],
              tables: [
                {
                  headers: ['Condition', 'Match', 'p50', 'p95', 'Decision'],
                  rows: [
                    { cls: '', cells: [['30s baseline', ''], ['31 / 37', 'num'], ['1,700 ms', 'num'], ['4,069 ms', 'num'], ['Baseline', 'num']] },
                    { cls: 'emph', cells: [['30s + in-request Encoder cache', ''], ['31 / 37', 'num acc'], ['1,585 ms', 'num'], ['2,640 ms', 'num acc'], ['Adopted', 'num acc']] },
                    { cls: 'dim', cells: [['5s input + 30s retry on miss', ''], ['28 / 37', 'num'], ['459 ms', 'num'], ['2,111 ms', 'num'], ['Accuracy drop', 'num']] }
                  ]
                },
                {
                  captionTitle: 'Exp B — Whisper small Reduction (PyTorch FP32 · No Retraining)',
                  captionFig: 'Encoder Only',
                  headers: ['Condition', 'Encoder p50', 'Match', 'Decision'],
                  rows: [
                    { cls: '', cells: [['Original architecture', ''], ['530.1 ms', 'num'], ['27 / 37', 'num'], ['Baseline', 'num']] },
                    { cls: 'emph', cells: [['Adjacent time-frame avg · 1,500 → 750', ''], ['282.1 ms', 'num acc'], ['29 / 37', 'num acc'], ['Candidate', 'num acc']] },
                    { cls: 'dim', cells: [['FFN width cut · 3,072 → 2,048', ''], ['439.8 ms', 'num'], ['11 / 37', 'num'], ['Rejected', 'num']] },
                    { cls: 'dim', cells: [['512 channels / 8 blocks (separate)', ''], ['351.6 / 358.4 ms', 'num'], ['0 / 37 each', 'num'], ['Rejected', 'num']] }
                  ]
                }
              ],
              stripsCols: 2,
              strips: [
                { accent: true, kicker: 'Service Adopted', title: 'In-request Encoder cache (p95 -35.1%)', body: 'Reuses acoustic encodings when model & Mel match, cutting tail latency by 1,429 ms at 31/37 accuracy.' },
                { accent: false, kicker: 'Next Candidate', title: 'Time-frame averaging (1,500 → 750)', body: 'Lowers Encoder p50 from 530.1 to 282.1 ms with 29/37 match without retraining.' }
              ],
              footnote: 'Exp A: 37 synthetic commands × 3 (111 local FastAPI requests). Exp B: 37 match cases, 6 utterances × 3 latency. Different runtimes/scopes; real-speaker outdoor validation remains pending.'
            }
          ]
        }
      }
    }
  };

  const t = content[lang];
  const app = document.getElementById('app');

  /* ==================== HELPERS ==================== */
  const extAttrs = (ext) => ext ? ' target="_blank" rel="noopener noreferrer"' : '';

  const getView = () => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const projectId = hash.startsWith('project-') ? hash.slice(8).split('/')[0] : '';
    return projectOrder.includes(projectId) ? `project-${projectId}` : 'home';
  };

  const languageSwitch = () => {
    const hash = window.location.hash || '#main';
    return `<div class="lang-switch" aria-label="${en ? 'Language' : '언어'}"><a href="./generated-page.html${hash}" lang="ko" ${!en ? 'aria-current="page"' : ''}>KO</a><span class="separator" aria-hidden="true">/</span><a href="./en.html${hash}" lang="en" ${en ? 'aria-current="page"' : ''}>EN</a></div>`;
  };

  const renderHeader = () => `<header class="site-header"><div class="shell header-inner"><a class="brand" href="./${page}#main" aria-label="${en ? 'Junmin Jang home' : '장준민 홈'}">${t.brand}<span>.</span></a><div class="header-actions"><nav class="primary-nav" aria-label="${en ? 'Main navigation' : '주요 메뉴'}"><a href="./${page}#projects">${t.nav.index}</a><a href="./${page}#stack">${t.nav.stack}</a><a href="./${page}#contact">${t.nav.contact}</a></nav>${languageSwitch()}</div></div></header>`;

  const renderFooter = () => `<footer class="site-footer"><div class="shell footer-inner"><span>${t.footerLeft}</span><span>${t.footerRight}</span></div></footer>`;

  const renderFolioTop = ([left, center, right]) => `<div class="folio-top"><span class="left">${left}</span><span class="center">${center}</span><span class="right">${right}</span></div>`;

  const renderStrips = (strips, cols) => {
    if (!strips || !strips.length) return '';
    return `<div class="detail-strip cols-${cols}">${strips.map(s => `<div class="detail-cell${s.accent ? ' accent' : ''}"><div class="dc-kicker">${s.kicker}</div><div class="dc-title">${s.title}</div><div class="dc-body">${s.body}</div></div>`).join('')}</div>`;
  };

  const renderFootnote = (text, link) => {
    if (!text && !link) return '';
    return `<div class="footnote-bar"><span>${text || ''}</span>${link ? `<a href="${link.href}"${extAttrs(link.ext)}>${link.label}</a>` : ''}</div>`;
  };

  const renderMiniLedger = (rows) => rows ? `<div class="mini-ledger">${rows.map(([k, v]) => `<div class="mini-ledger-row"><span class="k">${k}</span><span class="v">${v}</span></div>`).join('')}</div>` : '';

  const renderNarratives = (items) => (items || []).map(([h, p]) => `<div class="narrative-sec"><h3>${h}</h3><p class="body-copy">${p}</p></div>`).join('');

  /* ==================== HOME VIEW ==================== */
  const renderHome = () => {
    const c = t.cover;
    const idx = t.index;
    const col = t.colophon;

    const tocRows = projectOrder.map(id => {
      const p = t.projects[id];
      return `<a class="cover-toc-row" href="./${page}#project-${id}"><span class="idx">${p.num}</span><span class="proj">${p.name}</span><span class="meta">${p.tocMeta} ↗</span></a>`;
    }).join('');

    const ledgerRows = projectOrder.map(id => {
      const p = t.projects[id];
      return `<a class="ledger-row" href="./${page}#project-${id}">
        <div class="ledger-num">${p.num}</div>
        <div class="ledger-title-col"><div class="cat">${p.cat}</div><div class="name">${p.name}</div><div class="pages">${p.meta}</div></div>
        <div class="ledger-desc">${p.desc}</div>
        <div class="ledger-metric"><div class="val">${p.metricVal}</div><div class="sub">${p.metricSub}</div><span class="row-cta">${idx.cta}</span></div>
      </a>`;
    }).join('');

    return `<main id="main" tabindex="-1">
      <section class="cover-section" aria-label="${en ? 'Cover' : '표지'}">
        <div class="shell">
          ${renderFolioTop([t.brand, 'JUNMIN JANG / 장준민', 'AI SYSTEMS · AGENT · SPEECH'])}
          <div class="cover-grid">
            <div class="cover-left">
              <div class="cover-reg"><span class="accent-dot" aria-hidden="true"></span><span>${c.reg}</span></div>
              <div class="cover-title-block">
                <h1 class="cover-wordmark">${c.wordmark}<span class="mark">.</span></h1>
                <p class="cover-statement">${c.statement}</p>
              </div>
            </div>
            <div class="cover-right">
              <div class="cover-author">
                <div class="cover-author-name">${c.authorName}</div>
                <div class="cover-author-en">${c.authorEn}</div>
              </div>
              <nav class="cover-toc" aria-label="${en ? 'Selected projects' : '프로젝트 목차'}">${tocRows}</nav>
              <div class="cover-contact">${c.contacts.map(item => `<a href="${item.href}"${extAttrs(item.ext)}>${item.label}</a>`).join('')}</div>
            </div>
          </div>
        </div>
      </section>

      <section class="index-section" id="projects" aria-labelledby="index-heading">
        <div class="shell">
          ${renderFolioTop([idx.topLeft, idx.topCenter, idx.topRight])}
          <div class="index-head">
            <h2 id="index-heading">${idx.title}</h2>
            <p>${idx.intro}</p>
          </div>
          <div class="ledger-list">${ledgerRows}</div>
          <div class="index-stack-strip"><span>${idx.stackStrip}</span><span>01—03</span></div>
        </div>
      </section>

      <section class="colophon-section" id="stack" aria-labelledby="colophon-heading">
        <div class="shell">
          ${renderFolioTop([col.topLeft, col.topCenter, col.topRight])}
          <div class="colophon-grid">
            <div class="colophon-left">
              <div class="kicker">${col.kicker}</div>
              <h2 class="colophon-hed" id="colophon-heading">${col.heading}</h2>
              <p class="body-copy">${col.lead}</p>
              <div class="principle-list">${col.principles.map(([pt, pd]) => `<div class="principle-row"><div class="pt">${pt}</div><div class="pd">${pd}</div></div>`).join('')}</div>
            </div>
            <div class="colophon-right">
              <div>
                <div class="colophon-subhead">${col.stackTitle}</div>
                <div class="stack-ledger">${col.stack.map(([cat, val]) => `<div class="stack-row"><span class="cat">${cat}</span><span class="val">${val}</span></div>`).join('')}</div>
              </div>
              <div id="contact">
                <div class="colophon-subhead">${col.linksTitle}</div>
                <div class="link-ledger">${col.links.map(([label, text, href, ext]) => `<div class="link-row"><span>${label}</span><a href="${href}"${extAttrs(ext)}>${text}</a></div>`).join('')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>`;
  };

  /* ==================== CASE STUDY SPREAD RENDERERS ==================== */
  const renderSpread = (s) => {
    const darkCls = s.dark ? ' spread-dark' : '';
    const figBar = `<div class="visual-caption-bar"><span class="title">${s.figTitle}</span><span class="fig">${s.figLabel}</span></div>`;

    if (s.layout === 'asym') {
      const specsHtml = s.specs ? `<div class="spec-line">${s.specs.map(([k, v]) => `<span><strong>${k}</strong> ${v}</span>`).join('')}</div>` : '';
      const pqHtml = s.pullQuote ? `<div class="pull-quote"><div>${s.pullQuote.main}</div><div class="pq-sub">${s.pullQuote.sub}</div></div>` : '';
      const rawHtml = s.rawCodes ? `<div class="raw-code-grid">${s.rawCodes.map(([cap, code]) => `<div class="raw-code"><div class="cap">${cap}</div><pre>${code}</pre></div>`).join('')}</div>` : '';

      return `<section class="spread${darkCls}" id="${s.id}" aria-labelledby="${s.id}-heading">
        <div class="shell">
          ${renderFolioTop(s.folio)}
          <div class="spread-asym">
            <div class="col-story">
              <div class="kicker">${s.kicker}</div>
              <h1 class="proj-title" id="${s.id}-heading">${s.title}</h1>
              <h2 class="editorial-hed">${s.hed}</h2>
              ${specsHtml}
              ${pqHtml}
              ${renderNarratives(s.narratives)}
              ${renderMiniLedger(s.ledger)}
              <div class="role-strip"><div class="r-lbl">${s.roleLabel}</div><p>${s.roleText}</p></div>
            </div>
            <div class="col-visual">
              ${figBar}
              <div class="schematic-wrap">${s.svg}</div>
              ${rawHtml}
              ${renderStrips(s.strips, s.stripsCols)}
              ${renderFootnote(s.footnote, s.footnoteLink)}
            </div>
          </div>
        </div>
      </section>`;
    }

    if (s.layout === 'stacked') {
      return `<section class="spread${darkCls}" id="${s.id}" aria-labelledby="${s.id}-heading">
        <div class="shell">
          ${renderFolioTop(s.folio)}
          <div class="spread-stacked">
            <div class="stacked-top">
              <div>
                <div class="kicker">${s.kicker}</div>
                <h2 class="proj-title stacked-title" id="${s.id}-heading">${s.title}</h2>
                <div class="stacked-files">${s.files}</div>
              </div>
              ${s.topCols.map(([lbl, copy]) => `<div><div class="micro-label">${lbl}</div><p class="body-copy">${copy}</p></div>`).join('')}
            </div>
            <div>
              ${figBar}
              <div class="schematic-wrap">${s.svg}</div>
              ${renderStrips(s.strips, s.stripsCols)}
              ${renderFootnote(s.footnote, s.footnoteLink)}
            </div>
          </div>
        </div>
      </section>`;
    }

    // Dark benchmark spread: asym-eval
    const h = s.heroStat;
    const barsHtml = s.bars ? `<div class="swiss-bars">${s.bars.map(b => `<div>
      <div class="s-bar-head"><span class="lbl">${b.label}</span><span class="delta">${b.delta}</span></div>
      <div class="s-bar-row"><span>${b.before[0]}</span><div class="s-bar-track"><div class="s-bar-fill base" style="width:${b.before[1]}%"></div></div><span class="s-bar-val">${b.before[2]}</span></div>
      <div class="s-bar-row"><span>${b.after[0]}</span><div class="s-bar-track"><div class="s-bar-fill after" style="width:${b.after[1]}%"></div></div><span class="s-bar-val">${b.after[2]}</span></div>
    </div>`).join('')}</div>` : '';

    const tablesHtml = (s.tables || []).map((tbl, i) => {
      const cap = tbl.captionTitle ? `<div class="visual-caption-bar benchmark-section-gap"><span class="title">${tbl.captionTitle}</span><span class="fig">${tbl.captionFig || ''}</span></div>` : '';
      return `${cap}<div class="table-scroll" role="region" aria-label="${tbl.captionTitle || s.figTitle} ${i + 1}" tabindex="0"><table class="ledger-table">
        <thead><tr>${tbl.headers.map((hd, idx) => `<th scope="col"${idx > 0 ? ' class="num"' : ''}>${hd}</th>`).join('')}</tr></thead>
        <tbody>${tbl.rows.map(r => `<tr${r.cls ? ` class="${r.cls}"` : ''}>${r.cells.map(([val, cls]) => `<td${cls ? ` class="${cls}"` : ''}>${val}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>`;
    }).join('');

    return `<section class="spread${darkCls}" id="${s.id}" aria-labelledby="${s.id}-heading">
      <div class="shell">
        ${renderFolioTop(s.folio)}
        <div class="spread-asym">
          <div class="col-story">
            <div class="kicker">${s.kicker}</div>
            <h2 class="proj-title" id="${s.id}-heading">${s.title}</h2>
            <h3 class="editorial-hed">${s.hed}</h3>
            <div class="hero-stat-block">
              <div class="micro-label">${h.label}</div>
              <div class="hero-stat-row"><span class="hero-num">${h.num}</span><span class="hero-stat-unit">${h.unit}</span></div>
              <div class="hero-sub-stats">${h.subs.map(([v, l]) => `<div><div class="hero-sub-val">${v}</div><div class="hero-sub-lbl">${l}</div></div>`).join('')}</div>
            </div>
            ${renderNarratives(s.narratives)}
            ${s.ledger ? `<div style="margin-top:auto">${renderMiniLedger(s.ledger)}</div>` : ''}
          </div>
          <div class="col-visual">
            ${figBar}
            ${barsHtml}
            ${tablesHtml}
            ${renderStrips(s.strips, s.stripsCols)}
            ${renderFootnote(s.footnote, s.footnoteLink)}
          </div>
        </div>
      </div>
    </section>`;
  };

  const renderProject = (id) => {
    const p = t.projects[id];
    const idx = projectOrder.indexOf(id);
    const prevId = projectOrder[(idx - 1 + projectOrder.length) % projectOrder.length];
    const nextId = projectOrder[(idx + 1) % projectOrder.length];
    const prev = t.projects[prevId];
    const next = t.projects[nextId];

    const subbar = `<div class="case-subbar"><div class="shell case-subbar-inner">
      <a class="back-link" href="./${page}#projects">${t.back}</a>
      <nav class="case-tabs" aria-label="${en ? 'Case study sections' : '프로젝트 섹션 목차'}">${p.tabs.map(tab => `<a href="#project-${id}/${tab.id}">${tab.label}</a>`).join('')}</nav>
    </div></div>`;

    const pager = `<nav class="case-pager" aria-label="${en ? 'Project navigation' : '프로젝트 이동'}"><div class="shell case-pager-grid">
      <a class="pager-link prev" href="./${page}#project-${prevId}"><span class="pager-dir">← ${t.pagerPrev}</span><span class="pager-title">${prev.num} ${prev.name}</span></a>
      <a class="pager-index" href="./${page}#projects">${t.pagerIndex}</a>
      <a class="pager-link next" href="./${page}#project-${nextId}"><span class="pager-dir">${t.pagerNext} →</span><span class="pager-title">${next.num} ${next.name}</span></a>
    </div></nav>`;

    return `<main id="main" tabindex="-1">${subbar}${p.spreads.map(renderSpread).join('')}${pager}</main>`;
  };

  /* ==================== ROUTER & RENDER ==================== */
  let currentView = null;

  function moveToHash(project) {
    if (project) {
      const section = window.location.hash.split('/')[1];
      if (section) {
        requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView({ behavior: 'instant', block: 'start' }));
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    } else if (window.location.hash && window.location.hash !== '#main') {
      const targetId = window.location.hash.slice(1);
      requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'instant', block: 'start' }));
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function render() {
    const view = getView();
    const project = view.startsWith('project-') ? view.slice(8) : null;
    const skip = document.querySelector('.skip-link');
    if (skip) skip.href = project ? `#project-${project}/overview` : '#main';

    if (currentView === view && app.hasChildNodes()) {
      const hash = window.location.hash || '#main';
      const koLink = app.querySelector('.lang-switch a[lang="ko"]');
      const enLink = app.querySelector('.lang-switch a[lang="en"]');
      if (koLink) koLink.href = `./generated-page.html${hash}`;
      if (enLink) enLink.href = `./en.html${hash}`;
      moveToHash(project);
      return;
    }

    currentView = view;
    app.innerHTML = renderHeader() + (project ? renderProject(project) : renderHome()) + renderFooter();

    document.title = project
      ? `${t.projects[project].name} — ${en ? 'Junmin Jang' : '장준민'}`
      : t.docTitleHome;

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content = project ? `${t.projects[project].name}: ${t.projects[project].desc}` : t.metaDescription;
    }

    moveToHash(project);
  }

  const skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    skipLink.addEventListener('click', (event) => {
      const hash = skipLink.getAttribute('href');
      document.documentElement.classList.add('keyboard-jump');
      requestAnimationFrame(() => document.documentElement.classList.remove('keyboard-jump'));
      if (hash === '#main') {
        const main = document.getElementById('main');
        if (main) {
          event.preventDefault();
          main.focus({ preventScroll: true });
          main.scrollIntoView({ block: 'start' });
        }
        return;
      }
      const match = hash.match(/^#project-([a-z0-9-]+)\/overview$/);
      if (!match) return;
      event.preventDefault();
      history.pushState(null, '', hash);
      const target = document.getElementById('overview-heading');
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: 'start' });
      }
    });
  }

  window.addEventListener('hashchange', render);
  render();
})();
