import type { Locale } from "@/lib/i18n";
import type { ProjectSlug, SiteContent } from "./types";

export const projectStacks: Record<ProjectSlug, string> = {
  gotion: 'Python · LangGraph',
  chigo: 'FastAPI · Whisper · CTranslate2 · Silero VAD',
  folio: 'FastAPI · Pydantic · pdfplumber · EasyOCR',
};

export const site: Record<Locale, SiteContent> = {
  ko: {
    brandMain: '장준민',
    brandSub: '· Junmin Jang',
    nav: {
      opensource: '오픈소스',
      projects: '프로젝트',
      activities: '활동',
      education: '학력',
      skills: '기술',
      contact: '연락처'
    },
    back: '← 포트폴리오로 돌아가기',
    pagerPrev: '이전 프로젝트',
    pagerNext: '다음 프로젝트',
    pagerIndex: '전체 목록',
    footerLeft: '장준민 · Junmin Jang · 대한민국',
    footerRight: '마지막 업데이트 · 2026-12-24',
    metaDescription: '장준민의 AI 엔지니어링 포트폴리오. MLX·Haystack·LangChain Docs 오픈소스 기여와 Gotion Agent, chi-go, Folio 프로젝트 및 수상·활동을 담았습니다.',
    docTitleHome: '장준민 — AI 엔지니어링 포트폴리오',
    hero: {
      eyebrow: 'AI 엔지니어 · 대한민국',
      name: '장준민',
      subname: 'Junmin Jang',
      role: '경북소프트웨어마이스터고등학교 · 인공지능 전공 (2025–2028)',
      focus: 'LLM 에이전트 · 음성 추론 · 백엔드 시스템 · 오픈소스',
      bio: '문제를 정확히 정의하고, 안정적으로 운영되며 성능과 신뢰를 검증할 수 있는 실전형 AI 시스템을 만듭니다.<br>문제가 생기면 원인을 끝까지 추적하고, 다른 사람이 검증할 수 있도록 회귀 테스트와 측정 기록을 남깁니다.',
      chips: [
        { label: 'junminn.j@gmail.com', href: 'mailto:junminn.j@gmail.com', ext: false },
        { label: 'GitHub', href: 'https://github.com/wkd09', ext: true },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/junmin09/', ext: true },
        { label: 'Gotion 평가 기록', href: '/writing/gotion-context-eval/', ext: false }
      ]
    },
    opensource: {
      title: '오픈소스 기여',
      sub: '직접 사용하는 AI 프레임워크의 버그와 느린 경로를 고치고, 테스트와 벤치마크 기록을 남겨 4건의 PR이 병합되었습니다.',
      linkText: 'GitHub ↗ github.com/wkd09',
      linkHref: 'https://github.com/wkd09',
      cta: 'PR 보기 ↗',
      detailLabel: '검증 내용 · 메모',
      items: [
        {
          repo: 'MLX',
          pr: 'PR #5045',
          status: 'Merged',
          href: 'https://github.com/ml-explore/mlx/pull/5045',
          title: 'BatchNorm 평가 경로의 불필요한 그래프 생성 생략',
          desc: '배치 통계 계산을 실제로 사용하는 분기 안으로 옮겨, running statistics를 쓰는 BatchNorm 평가 시 불필요한 그래프 생성을 건너뛰었습니다.',
          metrics: '<strong>그래프 생성 -62.1–62.8%</strong> · 동기화 포함 forward 지연 <strong>-2.2–2.9%</strong> (Apple M4, 3회 단일 forward 중앙값)',
          bullets: [
            '평가 모드에서 쓰지 않는 배치 통계 연산이 계산 그래프에 포함되지 않도록 분기 구조를 수정했습니다.',
            '해당 경로의 동작을 보장하는 회귀 테스트를 추가해 PR과 함께 제출했습니다.'
          ]
        },
        {
          repo: 'Haystack',
          pr: 'PR #13721',
          status: 'Merged',
          href: 'https://github.com/deepset-ai/haystack/pull/13721',
          title: 'RecursiveDocumentSplitter 한글·이모지 깨짐 및 오프셋 수정',
          desc: '토큰 바이트에서 UTF-8 문자 시작 위치를 계산해 원본 텍스트를 정확히 자르도록 고쳐 다바이트 문자 깨짐을 해결했습니다.',
          metrics: '<strong>한글 · 이모지 · chunk overlap</strong> 회귀 테스트 추가 · 리뷰 피드백 반영',
          bullets: [
            '기존 바이트 경계 처리에서 발생하던 한글·이모지 문자 깨짐과 잘못된 offset 문제를 재현·수정했습니다.',
            '메인테이너 리뷰 의견을 반영해 엣지 케이스 회귀 테스트를 보완한 뒤 병합되었습니다.'
          ]
        },
        {
          repo: 'Haystack',
          pr: 'PR #14052',
          status: 'Merged',
          href: 'https://github.com/deepset-ai/haystack/pull/14052',
          title: 'MarkdownHeaderSplitter 주석 내 제목(#) 오인식 수정',
          desc: 'HTML 주석과 코드 블록을 문서 순서대로 스캔해 HTML 주석 안의 제목을 실제 헤더 메타데이터로 잘못 읽지 않도록 고쳤습니다.',
          metrics: '<strong>133 / 133 pytest 통과</strong> · 문서 및 릴리즈 노트 업데이트',
          bullets: [
            'HTML 주석 블록과 fenced code block을 문서 순서대로 추적해 주석 내부 헤더를 건너뛰게 했습니다.',
            '주석·코드 블록 회귀 테스트 케이스를 추가하고 관련 문서와 릴리즈 노트를 함께 수정했습니다.'
          ]
        },
        {
          repo: 'LangChain Docs',
          pr: 'PR #8352',
          status: 'Merged',
          href: 'https://github.com/langchain-ai/docs/pull/8352',
          title: 'Python 문서 로더 가이드에 DuckDBLoader 추가',
          desc: 'Python 문서 로더 가이드에 DuckDBLoader 사용법, 지원 종료 상태, 원본 링크를 정리해 공식 문서에 반영했습니다.',
          metrics: '<strong>2개 쿼리 행 문서 분리</strong> 동작 검증 완료 · 공식 문서 병합',
          bullets: [
            '지원 종료된 상태를 명확히 안내하고 원본 소스 링크를 연결해 사용자 혼란을 줄였습니다.',
            '쿼리 결과 2행이 각각 독립된 텍스트와 메타데이터 문서로 나뉘는 동작을 직접 확인했습니다.'
          ]
        }
      ]
    },
    projectsSection: {
      title: '프로젝트',
      sub: '카드를 누르거나 “설계 상세 · 한계 보기”를 펼치면 핵심 내용을 바로 볼 수 있고, “케이스 스터디 →”에서 전체 도식과 벤치마크를 확인할 수 있습니다.',
      detailLabel: '설계 상세 · 한계 보기',
      openCaseStudy: '케이스 스터디 →'
    },
    activities: {
      title: '수상 · 활동',
      sub: '전시 데모, 해커톤, 수상 내역과 해외 연수 프로그램을 정리했습니다.',
      foldLabel: '수상 6건 전체 및 해외 프로그램 보기',
      highlights: [
        {
          org: 'AI EXPO KOREA 2026',
          date: '2026년 5월 6–8일',
          title: 'Folio 부스 운영 및 라이브 데모',
          sub: '오프라인 전시 · 실시간 시연',
          bullets: ['방문객에게 포트폴리오 업로드부터 AI 분석 결과 확인까지 Folio의 실제 동작 과정을 직접 시연·설명했습니다.']
        },
        {
          org: 'AX Talent War Hackathon',
          date: '2026년 7월',
          title: 'MUSINSA 예선 챌린지 — 상위 약 10%',
          sub: '약 5,300명 신청 · 예선 상위권',
          bullets: ['MUSINSA 관련 비즈니스 문제를 정의하고 해결 방향을 탐색해 예선 상위 약 10% 안에 들었습니다.']
        },
        {
          org: '대회 · 전시 · 논문',
          date: '2026년',
          title: 'ADSA+ EXPO 2026 아이디어톤 · 한국인공지능협회장상',
          sub: '전시 참가 · 본선 진출 · 논문 투고',
          bullets: [
            'ADSA+ EXPO 2026(2026년 11월 26–27일) 전시에 참가하고 아이디어톤에서 한국인공지능협회장상을 수상했습니다.',
            '경북대학교 스타트업 아이디어톤 본선에 진출했고, 삼성휴먼테크논문대상에 논문을 제출했습니다.'
          ]
        }
      ],
      awardsLabel: '수상 내역 (6건)',
      awards: [
        ['한국인공지능협회장상', 'ADSA+ EXPO 2026 아이디어톤'],
        ['우수상', '연합 소프트웨어 해커톤'],
        ['성장향상장학금 (100만 원)', '장학금'],
        ['최우수상', '교내 해커톤'],
        ['금상', '교내 캡스톤 프로젝트'],
        ['동상', '교내 포트폴리오 대회']
      ],
      intlLabel: '해외 연수 및 교류 프로그램',
      intl: [
        ['G-STEP 2025 (싱가포르)', '영어 연수 및 IT 기업 탐방 · 2025년 8월'],
        ['일본 고교 수업 및 IT 기업 탐방', '현지 수업 참여 및 기업 방문 · 2026년 10월 5–9일'],
        ['실리콘밸리 소프트웨어 연수 (미국)', '참가 예정 · 2027년 1월']
      ]
    },
    education: {
      title: '학력',
      items: [
        {
          org: '경북소프트웨어마이스터고등학교',
          date: '2025–2028',
          title: '인공지능(AI) 전공',
          sub: 'Gyeongbuk Software Meister High School · 대한민국',
          bullets: ['팀 프로젝트(Gotion Agent, chi-go, Folio)와 오픈소스 기여(MLX, Haystack, LangChain Docs)를 중심으로 백엔드·AI 시스템을 학습하고 있습니다.']
        }
      ]
    },
    skills: {
      title: '기술 스택',
      groups: [
        ['언어 · 백엔드', ['Python', 'SQL', 'FastAPI', 'Pydantic']],
        ['LLM · 에이전트', ['LangGraph', 'Hugging Face Transformers']],
        ['음성 추론 · 문서 처리', ['Whisper', 'CTranslate2', 'Silero VAD', 'pdfplumber', 'EasyOCR']],
        ['데이터베이스 · 테스트 · 도구', ['PostgreSQL', 'pgvector', 'pytest', 'Docker', 'GitHub']]
      ]
    },
    contact: {
      title: '연락처',
      lead: 'AI 엔지니어링, 오픈소스 협업, 프로젝트 관련 이야기는 이메일로 편하게 연락해 주세요.',
      chips: [
        { label: 'junminn.j@gmail.com', href: 'mailto:junminn.j@gmail.com', ext: false, primary: true },
        { label: 'GitHub ↗', href: 'https://github.com/wkd09', ext: true, primary: false },
        { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/junmin09/', ext: true, primary: false },
        { label: 'Gotion 평가 요약 ↗', href: '/writing/gotion-context-eval/', ext: false, primary: false },
        { label: 'Folio 저장소 ↗', href: 'https://github.com/Folio-Ai-project/Folio', ext: true, primary: false }
      ]
    },
    projects: {
      gotion: {
        num: '01', cat: '에이전트 · 문맥 제어', name: 'Gotion Agent',
        meta: '팀 프로젝트 · 노트 및 퀴즈 도우미', tocMeta: '문맥 제어 · 검증 · 평가',
        figVal: '8 → 13 / 15', figSub: '답변 충족률 +33.3%p<br>입력 토큰 -45.7% · 비용 -31.8%',
        cardMetrics: '<strong>86.7%</strong> 기준 충족 (13/15) · <strong>-45.7%</strong> 입력 토큰 · <strong>-31.8%</strong> 답변 호출 추정 비용',
        cardLinks: [{ label: '평가 기록 ↗', href: '/writing/gotion-context-eval/', ext: false }],
        cardDetails: [
          '기존 최근 8턴(각 1,000자) 절단에서 빠지던 퀴즈 <code>result</code> 필드를 질문 기반 최대 200건 후보 선별로 복구했습니다.',
          '<strong>대화(2,000 tok) / 도구 결과(1,600 tok)</strong> 예산을 분리하고 LangGraph에서 허용 도구 필터링·2단계 실행 전 검증(Validator, Critic)을 추가했습니다.',
          '<strong>한계:</strong> <code>gpt-4o-mini</code> temperature 0, 고정 15건 단일 실행 결과입니다(p50 -371 ms, p95 +88 ms). 사례 확대와 반복 실행 검증이 다음 과제입니다.'
        ],
        desc: '긴 대화에서 이전 퀴즈와 사용자 조건이 빠지던 문제를 질문 기반 문맥 선별, 토큰 예산 분리, 실행 전 2단계 검증으로 해결했습니다.',
        tabs: [
          { id: 'overview', label: '01 문맥 관리' },
          { id: 'routing', label: '02 실행 전 검증' },
          { id: 'evaluation', label: '03 평가 결과' }
        ],
        spreads: [
          {
            id: 'overview', dark: false, layout: 'asym',
            folio: ['01 / Gotion Agent', '긴 대화 문맥 설계', '에이전트 · 문맥 제어'],
            kicker: '01 — 문맥 관리',
            title: 'Gotion Agent',
            hed: '최근 8턴만 남기다 끊기던 퀴즈 문맥을 질문 기반 예산 분리로 복구했습니다',
            specs: [['유형', '팀 프로젝트'], ['기술', projectStacks.gotion]],
            narratives: [
              ['문제 상황', '자연어 요청을 노트 검색·답변, 퀴즈, 메모리 기능에 연결하는 Agent에서 이전 퀴즈의 2번 문제를 물으면 문항을 답변에 쓰지 못했습니다. 기존 서버는 최근 메시지 8개만 각 1,000자로 잘라 보냈고, 문제·보기가 담긴 <code>result</code> 필드를 전달하지 않았기 때문입니다.'],
              ['왜 대화 창만 늘리지 않았나', '단순히 대화 창을 늘리면 긴 검색 결과가 사용자 조건을 밀어내고 토큰 비용이 커집니다. 임베딩 검색 지연과 별도 인프라를 추가하기 전에, <strong>현재 질문 기준으로 최대 200건 후보에서 관련 발화를 고르고</strong> <strong>대화(2,000 tok)와 도구 결과(1,600 tok) 예산을 분리</strong>해 빠지는 원인을 코드 규칙으로 직접 막았습니다.']
            ],
            ledger: [
              ['후보 대화 수', '동일 세션 최대 200건'],
              ['토큰 예산 분리', '대화 2,000 · 도구 1,600 tok']
            ],
            roleLabel: '담당 범위',
            roleText: 'Agent 파이프라인, 요청별 도구 노출 제어, 문맥 관리자(발화 선별 · 예산 분리 · 검색 결과 압축) 구현. 전체 노트·퀴즈 서비스는 팀 결과물입니다.',
            figTitle: '개선 전·후 비교 — 문맥 조립 파이프라인',
            figLabel: '그림 01.1',
            schematic: 'gotionContext',
            stripsCols: 3,
            strips: [
              { accent: true, kicker: '01 · 누락 복구', title: '퀴즈 result 필드 복구', body: '기존 최근 8턴 절단에서 빠지던 문제·보기 데이터를 현재 질문 참조 규칙으로 다시 선택합니다.' },
              { accent: false, kicker: '02 · 예산 분리', title: '검색 결과 압축 분리', body: '긴 검색 결과가 대화 이력을 밀어내지 않도록 도구 결과 예산을 1,600 tok으로 따로 제한했습니다.' },
              { accent: false, kicker: '03 · 문맥 일치', title: '계획·답변 단계 공유', body: '계획 수립과 최종 답변이 같은 조립 문맥을 읽어 단계 간 내용이 어긋나는 문제를 줄였습니다.' }
            ],
            footnote: '비용 계측은 모델이 반환한 입력·출력·캐시 토큰을 기준으로 산정했습니다.',
            footnoteLink: { label: '평가 기록 ↗', href: '/writing/gotion-context-eval/', ext: false }
          },
          {
            id: 'routing', dark: false, layout: 'stacked',
            folio: ['01 / Gotion Agent', '도구 선택 및 실행 전 검증', '실행 안전성'],
            kicker: '01 — 실행 전 검증',
            title: '도구 선택과<br>계획 검증을 분리했습니다',
            files: 'agent/core/graph.py · validator.py · critic.py',
            topCols: [
              ['01 · 왜 후보 도구를 먼저 좁혔는가', '노트 검색과 퀴즈 생성처럼 용도가 다른 도구를 매번 전부 넘기면 계획 단계에서 도구의 용도와 실행 순서를 동시에 고민해야 합니다. 요청 의도 분류와 허용 도구 범위 결정을 앞단(<code>Route → Policy</code>)으로 분리해 불필요한 도구 정보를 줄였습니다.'],
              ['02 · 2단계 실행 전 검증', 'LLM이 만든 계획은 바로 실행하지 않습니다. 비용이 들지 않는 코드(<strong>Validator</strong>)로 허용 목록·필수 인자·단계 참조를 먼저 검사하고, 형식은 맞지만 의도에 어긋나는 호출 순서는 <strong>Critic</strong>이 한 번 더 걸러낸 뒤에만 실행 단계로 넘깁니다.']
            ],
            figTitle: '전체 흐름 — 요청 → 허용 도구 필터링 → 2단계 검증 → 실행',
            figLabel: '그림 01.2',
            schematic: 'gotionRouting',
            stripsCols: 3,
            strips: [
              { accent: false, kicker: 'agent/core/graph.py', title: '상태 그래프 · 도구 노출 제어', body: '요청 의도와 정책 결과에 따라 현재 요청에서 허용된 도구 정보만 계획 단계에 전달합니다.' },
              { accent: true, kicker: 'agents/validator.py', title: '코드 규칙으로 즉시 검사', body: '허용 도구 목록 일치 여부, 필수 인자 누락, 이전 단계 출력 참조 오류를 실행 전 코드로 차단합니다.' },
              { accent: true, kicker: 'agents/critic.py', title: '의도 · 순서 맞는지 재확인', body: '형식은 맞더라도 현재 사용자 의도에 어긋나는 도구 호출 순서를 실행 전 한 번 더 거릅니다.' }
            ],
            footnote: '도구 선택·검증 단계는 코드 구현으로 확인된 구조이며, 별도 분류 정확도 지표는 이번 측정 범위에 포함하지 않았습니다.',
            footnoteLink: { label: '관련 기록 ↗', href: '/writing/gotion-context-eval/', ext: false }
          },
          {
            id: 'evaluation', dark: true, layout: 'asym-eval',
            folio: ['01 / Gotion Agent', '정량 평가 · 긴 대화 15건', '벤치마크'],
            kicker: '01 — 평가 결과',
            title: 'Gotion 평가',
            hed: '답변 충족률은 86.7%로 끌어올리고, 입력 토큰은 45.7% 줄였습니다',
            heroStat: {
              label: '답변 기준 충족',
              num: '8 → 13',
              unit: '/ 15건 (+33.3%p)',
              subs: [
                ['-45.7%', '입력 토큰 (17.5k → 9.5k)'],
                ['-31.8%', '답변 호출 추정 비용']
              ]
            },
            narratives: [
              ['통제 조건', '규칙 기반 Planner·Critic·Executor와 답변 모델(<code>gpt-4o-mini-2024-07-18</code>, temperature 0)을 고정하고, <strong>답변 도구에 넘기는 대화 문맥만 교체</strong>해 문맥 변경 효과를 따로 비교했습니다.'],
              ['트레이드오프와 다음 검증', '중앙값(p50) 지연은 <code>-371 ms</code> 줄었으나 꼬리(p95) 지연은 <code>+88 ms</code> 늘었습니다. 단일 15건 실행의 한계를 감안해, 사례 확대·반복 실행과 <code>2,000 / 1,600</code> 예산 비율 비교를 다음 검증 과제로 정리했습니다.']
            ],
            ledger: [
              ['평가 모델', 'gpt-4o-mini-2024-07-18'],
              ['실행 조건', 'temperature 0 · 단일 실행'],
              ['비교 커밋', 'be5324d → c1eb066']
            ],
            figTitle: '개선 전 vs 개선 후 — 정량 지표 비교',
            figLabel: '그림 01.3',
            bars: [
              { label: '최종 답변 기준 충족률 (사례별 필수 사실·형식 검토)', delta: '+33.3%p (8/15 → 13/15)', before: ['개선 전', 53.3, '53.3%'], after: ['개선 후', 86.7, '86.7%'] },
              { label: '모델 보고 입력 토큰 합계', delta: '-45.7% (-8,026 tok)', before: ['개선 전', 100, '17,577'], after: ['개선 후', 54.3, '9,551'] },
              { label: '응답 지연시간 중앙값 (p50)', delta: '-371 ms (-23.2%)', before: ['개선 전', 100, '1,596 ms'], after: ['개선 후', 76.8, '1,225 ms'] }
            ],
            tables: [
              {
                headers: ['지표', '개선 전', '개선 후', '변화'],
                rows: [
                  { cls: 'emph', cells: [['최종 답변 기준 충족', ''], ['8 / 15', 'num'], ['13 / 15', 'num acc'], ['+5건', 'num acc']] },
                  { cls: '', cells: [['입력 토큰 합계', ''], ['17,577', 'num'], ['9,551', 'num'], ['-45.7%', 'num']] },
                  { cls: '', cells: [['입력 + 출력 토큰 합계', ''], ['20,469', 'num'], ['12,453', 'num'], ['-39.2%', 'num']] },
                  { cls: '', cells: [['답변 호출 추정 비용', ''], ['$0.003921', 'num'], ['$0.002675', 'num'], ['-31.8%', 'num']] },
                  { cls: '', cells: [['지연시간 p50 / p95', ''], ['1,596 / 7,683 ms', 'num'], ['1,225 / 7,771 ms', 'num'], ['-371 / +88 ms', 'num']] }
                ]
              }
            ],
            stripsCols: 2,
            strips: [
              { accent: true, kicker: '남은 실패 01', title: '언어 지시 불일치', body: '영어 답변을 요청한 긴 대화 사례에서 문맥은 복구됐으나 최종 응답을 한국어로 생성한 실패 1건이 남았습니다.' },
              { accent: false, kicker: '남은 실패 02', title: '반복 문맥에서의 장황한 답변', body: '정보가 적은 반복 대화가 포함된 사례에서 불필요하게 긴 답변을 출력해 형식 기준을 벗어나며 p95에 영향을 줬습니다.' }
            ],
            footnote: '고정 15건 전후 각 1회 실행(기준 <code>be5324d</code> → 개선 <code>c1eb066</code>). 실제 DB 검색·LLM Planner는 제외했습니다. 비용은 답변 호출 추정치이며 운영 성능·재현성은 별도 검증이 필요합니다.',
            footnoteLink: { label: '원본 요약 ↗', href: '/writing/gotion-context-eval/', ext: false }
          }
        ]
      },

      folio: {
        num: '03', cat: '문서 AI · 백엔드', name: 'Folio',
        meta: '팀 프로젝트 · AI 서버 개발 · 2026년 1–4월', tocMeta: '공통 형식 · 병렬 처리',
        figVal: '단일 토큰', figSub: 'PDF·이미지 공통 블록<br>3개 작업 병렬 실행',
        cardMetrics: '<strong>page · text · bbox</strong> 공통 형식 · <strong>3 workers</strong> 병렬 실행',
        cardLinks: [{ label: '저장소 ↗', href: 'https://github.com/Folio-Ai-project/Folio', ext: true }],
        cardDetails: [
          'PDF(<code>pdfplumber</code>)와 이미지(<code>EasyOCR</code>)의 다른 추출 결과를 <code>page + text + bbox</code> 공통 토큰으로 묶어 <code>_tokens_to_blocks</code>와 Pydantic 응답 모델로 연결했습니다.',
          '핵심 분석만 순차로 두고 서로 독립적인 회사 추천·리뷰·로드맵 3개 작업을 <code>ThreadPoolExecutor(max_workers=3)</code>로 병렬 실행했습니다.',
          '<strong>한계:</strong> 통합 <code>consulting</code> 응답을 위해 전체 완료를 기다리는 구조(All-Wait Join)이며, 동일 조건 순차 대비 지연 단축 수치는 원본 로그가 없어 별도로 주장하지 않습니다.'
        ],
        desc: 'PDF(pdfplumber)와 이미지(EasyOCR)의 서로 다른 추출 결과를 하나의 좌표 토큰 형식으로 통합하고, 독립적인 3가지 세부 분석을 병렬 실행으로 분리했습니다.',
        tabs: [
          { id: 'overview', label: '01 문서 형식 통합' },
          { id: 'parallel', label: '02 병렬 실행' }
        ],
        spreads: [
          {
            id: 'overview', dark: false, layout: 'asym',
            folio: ['02 / Folio', 'PDF·이미지 입력 정리', '문서 AI'],
            kicker: '02 — 문서 형식 통합',
            title: 'Folio',
            hed: 'PDF와 이미지의 다른 추출 결과를 하나의 좌표 토큰 형식으로 통합했습니다',
            specs: [['유형', '팀 프로젝트'], ['기술', projectStacks.folio]],
            narratives: [
              ['문제 상황', '포트폴리오 문서를 분석할 때 PDF는 <code>pdfplumber</code>, 이미지는 <code>EasyOCR</code>로 텍스트를 추출합니다. 두 도구의 출력 구조가 달라 그대로 넘기면 레이아웃 묶기와 분석 프롬프트마다 파일 형식별 분기가 퍼집니다.'],
              ['왜 공통 형식으로 묶었나', '입력 경계에서 두 결과를 <strong>페이지 번호 + 텍스트 + bbox 좌표</strong>의 공통 토큰 목록으로 정리했습니다. 덕분에 <code>_tokens_to_blocks</code>와 뒤쪽 분석 코드는 어떤 도구로 뽑았는지 몰라도 되고, Pydantic 응답 모델까지 일관된 형식으로 이어집니다.']
            ],
            ledger: [
              ['PDF 추출', 'pdfplumber (텍스트·좌표)'],
              ['이미지 OCR', 'EasyOCR (텍스트·bbox)'],
              ['응답 검증', 'Pydantic 구조화 응답']
            ],
            roleLabel: '담당 범위',
            roleText: 'AI 서버 / 백엔드 문서 입력 정리, 분석 프롬프트, Pydantic 응답 스키마 및 API 연동 담당.',
            figTitle: '입력 정리 — 여러 파일 형식 → 페이지 토큰 → 레이아웃 블록',
            figLabel: '그림 02.1',
            schematic: 'folioContract',
            rawCodes: [
              ['입력 예시 — 가상 페이지 토큰', `{ "page": 1, "tokens": [\n  { "text": "API",    "bbox": [48, 24, 75, 40] },\n  { "text": "Design", "bbox": [82, 24, 132, 40] }\n]}`],
              ['출력 예시 — 블록 변환 결과', `[{\n  "block_id": 0,\n  "text": "API Design"\n}]`]
            ],
            stripsCols: 3,
            strips: [
              { accent: true, kicker: '01 · 형식 분리', title: '추출 도구 차이 격리', body: 'PDF와 이미지의 차이를 입력 단계에서 흡수해 뒤쪽 분석 프롬프트는 한 가지 형식만 읽습니다.' },
              { accent: false, kicker: '02 · 좌표 묶기', title: '좌표 기반 블록 병합', body: '<code>_tokens_to_blocks</code>가 가까운 <code>bbox</code> 토큰을 문맥 단위의 레이아웃 블록으로 묶습니다.' },
              { accent: false, kicker: '03 · 출력 검사', title: 'Pydantic 형식 보장', body: 'LLM 응답을 Pydantic 모델로 검사해 API 사용자가 항상 같은 키 구조를 받도록 제한합니다.' }
            ],
            footnote: '공개 함수 <code>_tokens_to_blocks</code>의 좌표 묶기 동작을 가상 토큰으로 확인했습니다. OCR 정확도와 LLM 사실성은 별도 검증 대상입니다.',
            footnoteLink: { label: 'pipeline.py ↗', href: 'https://github.com/Folio-Ai-project/Folio/blob/main/ai_server/engines/pipeline.py', ext: true }
          },
          {
            id: 'parallel', dark: false, layout: 'stacked',
            folio: ['02 / Folio', '의존성 기준 병렬 파이프라인', '병렬 분기 · 취합'],
            kicker: '02 — 병렬 실행',
            title: '핵심 분석은 순차로,<br>세부 분석은 병렬로 분리했습니다',
            files: 'ai_server/engines/pipeline.py',
            topCols: [
              ['01 · 왜 일부만 병렬로 실행했나', '<strong>회사 추천 · 포트폴리오 리뷰 · 성장 로드맵</strong>은 모두 정리된 포트폴리오와 핵심 분석 결과를 읽지만, 서로의 결과는 필요로 하지 않습니다. 핵심 분석까지만 순서대로 실행하고 독립적인 3개 작업만 <code>ThreadPoolExecutor(max_workers=3)</code>로 동시에 돌려 별도 오케스트레이션 도구 없이 독립 작업을 동시에 처리했습니다.'],
              ['02 · 현재 한계와 다음 과제', '초기 버전에서는 일관된 <code>consulting</code> 응답 형식을 우선해 세 작업이 모두 끝날 때까지 기다립니다(All-Wait Join). 따라서 전체 시간은 가장 느린 작업에 좌우되며, 일부 실패 허용과 같은 조건 순차 실행 대비 속도 비교가 다음 과제입니다.']
            ],
            figTitle: '실행 흐름 — 순차 핵심 분석 → 3개 병렬 작업 → 통합 결과',
            figLabel: '그림 02.2',
            schematic: 'folioParallel',
            stripsCols: 3,
            strips: [
              { accent: true, kicker: '결과 키 01', title: 'recommended_companies', body: '정리된 포트폴리오와 핵심 분석 요약을 바탕으로 어울리는 기업 후보를 별도 스레드에서 생성합니다.' },
              { accent: true, kicker: '결과 키 02', title: 'portfolio_review', body: '같은 핵심 분석 결과를 읽어 항목별 강점과 보완할 점을 동시에 작성합니다.' },
              { accent: false, kicker: '결과 키 03 · 한계', title: 'roadmap · 전체 대기 취합', body: '성장 로드맵까지 3건이 모두 끝나면 <code>consulting</code>으로 합칩니다. 일부 성공만 먼저 반환하는 처리는 다음 과제입니다.' }
            ],
            footnote: '공개 코드 구현에서 확인한 실행 구조입니다. 같은 조건의 순차 실행 대비 지연 단축 폭은 원본 로그가 없어 별도로 적지 않습니다.',
            footnoteLink: { label: 'Folio 저장소 ↗', href: 'https://github.com/Folio-Ai-project/Folio', ext: true }
          }
        ]
      },

      chigo: {
        num: '02', cat: '음성 AI · 추론 최적화', name: 'chi-go',
        meta: '팀 프로젝트 · 골프 음성 명령 API', tocMeta: '음성 파이프라인 · CPU 벤치마크',
        figVal: 'p95 -35.1%', figSub: '4,069 → 2,640 ms (CPU INT8)<br>명령 일치 31/37 유지',
        cardMetrics: '<strong>p95 -35.1%</strong> (4,069 → 2,640 ms) · <strong>31/37</strong> 명령 일치 유지 · <strong>3종 기각</strong> 구조 축소',
        cardLinks: [],
        cardDetails: [
          '야외 무음·잡음을 막기 위해 <code>Silero VAD</code>로 실제 말소리만 통과시키고, 명령 미검출 시에만 한국어 숫자 힌트로 1회 재인식해 사용자 확인 후보를 반환합니다.',
          '재인식은 Mel 입력이 같으므로 같은 요청 안의 Whisper <strong>Encoder 출력을 재사용</strong>해 정확도 31/37을 지키며 CPU p95를 1,429 ms 단축했습니다.',
          '<strong>기각·한계:</strong> 5초 축소(28/37)와 재학습 없는 FFN·채널·블록 축소(11/37, 0/37)는 모두 기각했습니다. 합성 음성 37개×3회 로컬 벤치마크라 실제 야외 발화 검증이 추가로 필요합니다.'
        ],
        desc: '짧은 한국어 골프 음성 명령의 오인식을 막기 위해 조건부 재인식과 사용자 확인 단계를 설계하고, 요청 내 Encoder 캐시와 구조 축소 실험을 측정했습니다.',
        tabs: [
          { id: 'overview', label: '01 음성 파이프라인' },
          { id: 'evaluation', label: '02 CPU 벤치마크' }
        ],
        spreads: [
          {
            id: 'overview', dark: false, layout: 'asym',
            folio: ['03 / chi-go', '한국어 음성 명령 · 안전 경계', '음성 AI'],
            kicker: '03 — 음성 파이프라인',
            title: 'chi-go',
            hed: '짧은 골프 발화의 오인식을 막기 위해 조건부 재인식과 확인 단계를 설계했습니다',
            pullQuote: { main: '“2타” <span class="pq-arrow">→</span> “있다”', sub: '짧은 한국어 발화 오인식이 그대로 저장되면 경기 기록이 잘못 남습니다.' },
            narratives: [
              ['왜 거르고, 한 번만 재시도하고, 확인받나', '야외 무음과 잡음이 Whisper로 그대로 들어가면 없는 말을 만들어내거나 느려지므로 <code>Silero VAD</code>로 실제 말소리만 넘깁니다. 숫자 힌트를 모든 발화에 강제로 넣으면 정상 발화까지 왜곡되고 느려지기 때문에 <strong>명령을 못 찾았을 때만 1회 재인식</strong>하고, 발음 보정 기록과 함께 <strong>사용자 확인 후보</strong>만 돌려줘 자동 오기입을 막았습니다.']
            ],
            ledger: [
              ['음성 구간 탐지', 'Silero VAD + Mel 특징'],
              ['재인식 조건', '미검출 시 숫자 힌트 1회'],
              ['보정 기록', '원문 + 발음 보정 방법 기록']
            ],
            roleLabel: '담당 범위',
            roleText: 'FastAPI 음성 명령 API, Whisper 변환 파이프라인, 점수 명령 해석 · 조건부 재인식, CPU 추론 속도 측정 구현.',
            figTitle: '처리 흐름 — 구간 탐지 → Whisper → 조건부 재인식 → 사용자 확인',
            figLabel: '그림 03.1',
            schematic: 'chigoSignal',
            stripsCols: 3,
            strips: [
              { accent: false, kicker: '01 · 소리 거르기', title: '실제 말소리 구간만 전달', body: 'Silero VAD로 무음을 잘라내고 Whisper 입력용 Mel 소리 특징을 만듭니다.' },
              { accent: true, kicker: '02 · 조건부 재시도', title: '필요할 때만 1회 재인식', body: '명령을 못 찾았을 때만 한국어 숫자 힌트를 붙여 다시 인식하고, Encoder 결과를 재사용해 지연을 줄입니다.' },
              { accent: false, kicker: '03 · 사용자 확인', title: '오인식 기록 오염 차단', body: '허용 명령과 인자를 검사한 뒤에도 바로 저장하지 않고 확인 후보만 돌려줘 최종 확정은 사용자가 결정합니다.' }
            ],
            footnote: '음성 API는 확인 후보를 돌려주는 역할까지만 담당하며, 경기 점수 확정은 앱의 별도 확인 단계에서 처리합니다.',
            footnoteLink: { label: '최적화 실험 보기 →', href: '#evaluation', ext: false }
          },
          {
            id: 'evaluation', dark: true, layout: 'asym-eval',
            folio: ['03 / chi-go', 'Whisper Encoder 캐시 및 구조 축소 실험', 'CPU 벤치마크'],
            kicker: '03 — 추론 벤치마크',
            title: 'chi-go',
            hed: '요청 내 Encoder 캐시로 CPU p95 지연을 35.1% 줄이고 명령 일치 31/37을 유지했습니다',
            heroStat: {
              label: 'CPU 꼬리 지연시간 (p95)',
              num: '-35.1%',
              unit: '4,069 → 2,640 ms',
              subs: [
                ['31 / 37', '명령·인자 일치 유지'],
                ['3종 기각', 'FFN · 채널 · 블록 축소']
              ]
            },
            narratives: [
              ['채택 — 요청 내 Encoder 재사용', '재인식은 Decoder 힌트만 달라질 뿐 Mel 소리 입력이 똑같습니다. 모델과 Mel이 같을 때만 같은 요청 안의 Encoder 출력을 재사용해 <strong>정확도 31/37을 지키며 p95를 1,429 ms 단축</strong>했습니다.'],
              ['기각 — 5초 축소와 모델 구조 축소', '5초 입력 축소는 명령 일치가 <code>28/37</code>로 떨어졌고, 재학습 없는 FFN·채널·블록 축소는 <code>11/37</code>, <code>0/37</code>로 무너져 모두 기각했습니다. 인접 시간 특징 평균(<code>1,500→750</code>)만 다음 검증 후보로 남겼습니다.']
            ],
            figTitle: '실험 A — CPU 명령 API (CTranslate2 INT8 · 로컬 요청 111건)',
            figLabel: '그림 03.2',
            bars: [
              { label: '꼬리 지연시간 (p95) — 정확도 31/37 유지하며 1,429 ms 단축', delta: '-35.1%', before: ['30초 기준선', 100, '4,069 ms'], after: ['+ Encoder 캐시', 64.9, '2,640 ms'] }
            ],
            tables: [
              {
                headers: ['실험 조건', '명령 일치', '중앙값(p50)', '꼬리(p95)', '판단'],
                rows: [
                  { cls: '', cells: [['30초 기준선', ''], ['31 / 37', 'num'], ['1,700 ms', 'num'], ['4,069 ms', 'num'], ['기준선', 'num']] },
                  { cls: 'emph', cells: [['30초 + 요청 내 Encoder 캐시', ''], ['31 / 37', 'num acc'], ['1,585 ms', 'num'], ['2,640 ms', 'num acc'], ['채택', 'num acc']] },
                  { cls: 'dim', cells: [['5초 입력 + 미검출 시 30초 재인식', ''], ['28 / 37', 'num'], ['459 ms', 'num'], ['2,111 ms', 'num'], ['정확도 하락', 'num']] }
                ]
              },
              {
                captionTitle: '실험 B — Whisper small 구조 축소 (PyTorch FP32 · 재학습 없음)',
                captionFig: 'Encoder만 측정',
                headers: ['실험 조건', 'Encoder p50', '명령 일치', '판단'],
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
              { accent: true, kicker: '서비스 채택', title: '요청 내 Encoder 캐시 (p95 -35.1%)', body: '모델·Mel이 같을 때 소리 특징만 재사용해 정확도 31/37을 그대로 지키며 꼬리 지연을 1,429 ms 줄였습니다.' },
              { accent: false, kicker: '다음 후보', title: '시간축 인접 특징 평균 (1,500 → 750)', body: '재학습 없이 Encoder p50을 530.1 → 282.1 ms로 줄이며 29/37을 유지해 다음 검증 후보로 남겼습니다.' }
            ],
            footnote: '실험 A: 합성 명령 37개×3회(로컬 FastAPI 111건). 실험 B: 명령 일치 37건, 지연 6발화×3회(같은 Decoder). 두 비교는 실행 환경과 범위가 다르며 실제 화자·야외 소음 검증이 추가로 필요합니다.'
          }
        ]
      }
    }
  },

  en: {
    brandMain: 'Junmin Jang',
    brandSub: '· 장준민',
    nav: {
      opensource: 'Open Source',
      projects: 'Projects',
      activities: 'Activities',
      education: 'Education',
      skills: 'Skills',
      contact: 'Contact'
    },
    back: '← Back to portfolio',
    pagerPrev: 'Previous project',
    pagerNext: 'Next project',
    pagerIndex: 'All projects',
    footerLeft: 'Junmin Jang · South Korea',
    footerRight: 'LAST UPDATED · 2026-12-24',
    metaDescription: 'Junmin Jang’s AI engineering portfolio: merged open-source PRs in MLX, Haystack, and LangChain Docs, plus Gotion Agent, chi-go, and Folio.',
    docTitleHome: 'Junmin Jang — AI Engineering Portfolio',
    hero: {
      eyebrow: 'AI Engineer · South Korea',
      name: 'Junmin Jang',
      subname: '장준민',
      role: 'Gyeongbuk Software Meister High School · AI Major (2025–2028)',
      focus: 'LLM Agents · Speech Inference · Backend Systems · Open Source',
      bio: 'I define problems clearly and build practical AI systems that run reliably, with performance and trust I can measure and verify.<br>When something breaks, I trace the root cause and leave regression tests and benchmark notes so others can verify every fix.',
      chips: [
        { label: 'junminn.j@gmail.com', href: 'mailto:junminn.j@gmail.com', ext: false },
        { label: 'GitHub', href: 'https://github.com/wkd09', ext: true },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/junmin09/', ext: true },
        { label: 'Gotion Eval Notes', href: '/writing/gotion-context-eval/', ext: false }
      ]
    },
    opensource: {
      title: 'Open Source',
      sub: 'I fix bugs and slow paths in AI frameworks I use, leaving tests and benchmarks so maintainers can verify every change. 4 pull requests merged.',
      linkText: 'GitHub ↗ github.com/wkd09',
      linkHref: 'https://github.com/wkd09',
      cta: 'View PR ↗',
      detailLabel: 'Verification notes',
      items: [
        {
          repo: 'MLX',
          pr: 'PR #5045',
          status: 'Merged',
          href: 'https://github.com/ml-explore/mlx/pull/5045',
          title: 'Skip unused graph work in BatchNorm eval',
          desc: 'Moved batch statistics computation into only the branches that use it, so BatchNorm evaluation with running statistics skips graph construction.',
          metrics: '<strong>Graph build -62.1–62.8%</strong> · Forward latency w/ sync <strong>-2.2–2.9%</strong> (Apple M4, 3 single-forward runs)',
          bullets: [
            'Moved batch statistics out of the eval path when running statistics are used so no unused compute graph is built.',
            'Added regression tests covering this BatchNorm evaluation path.'
          ]
        },
        {
          repo: 'Haystack',
          pr: 'PR #13721',
          status: 'Merged',
          href: 'https://github.com/deepset-ai/haystack/pull/13721',
          title: 'Fix UTF-8 corruption in RecursiveDocumentSplitter',
          desc: 'Counted UTF-8 character start bytes to slice source text at exact offsets, fixing Hangul and emoji corruption and wrong chunk offsets.',
          metrics: '<strong>Hangul · emoji · chunk overlap</strong> regression tests · review feedback applied',
          bullets: [
            'Reproduced and fixed text corruption caused by multi-byte UTF-8 characters during splitting.',
            'Added regression tests for Hangul, emoji, and chunk overlap and updated the PR based on reviewer feedback.'
          ]
        },
        {
          repo: 'Haystack',
          pr: 'PR #14052',
          status: 'Merged',
          href: 'https://github.com/deepset-ai/haystack/pull/14052',
          title: 'Skip comment headings in MarkdownHeaderSplitter',
          desc: 'Scanned HTML comments and fenced code blocks in source order to skip headings inside HTML comment blocks instead of turning them into metadata.',
          metrics: '<strong>133 / 133 pytest passed</strong> · docs & release notes updated',
          bullets: [
            'Tracked HTML comments and fenced code blocks in source order so commented headings are ignored.',
            'Added regression tests for comments and code fences and updated docs and release notes.'
          ]
        },
        {
          repo: 'LangChain Docs',
          pr: 'PR #8352',
          status: 'Merged',
          href: 'https://github.com/langchain-ai/docs/pull/8352',
          title: 'Add DuckDBLoader to Python loader guide',
          desc: 'Added DuckDBLoader to the Python document loader guide, noted its discontinued status, and linked directly to the source.',
          metrics: '<strong>2-row split verified</strong> · merged into official docs',
          bullets: [
            'Documented the loader clearly alongside its discontinued status and upstream source link.',
            'Verified that two query rows turned into separate documents with their own text and metadata.'
          ]
        }
      ]
    },
    projectsSection: {
      title: 'Projects',
      sub: 'Expand “Details & limits” for a quick summary, or open “Case study →” for full diagrams and measured benchmarks.',
      detailLabel: 'Details & limits',
      openCaseStudy: 'Case study →'
    },
    activities: {
      title: 'Awards & Activities',
      sub: 'Live demos, hackathons, awards, and international study programs.',
      foldLabel: 'Show all 6 awards & international programs',
      highlights: [
        {
          org: 'AI EXPO KOREA 2026',
          date: 'May 6–8, 2026',
          title: 'Folio Booth and Live Demo',
          sub: 'Live exhibition demo',
          bullets: ['Walked booth visitors through Folio live, from uploading a portfolio to viewing the AI analysis.']
        },
        {
          org: 'AX Talent War Hackathon',
          date: 'Jul 2026',
          title: 'MUSINSA Preliminary Challenge — Top ~10%',
          sub: 'About 5,300 registered',
          bullets: ['Defined a business problem related to MUSINSA and explored solutions, ranking in approximately the top 10% in the preliminary round.']
        },
        {
          org: 'Competitions & Research',
          date: '2026',
          title: 'Korea AI Association Chair’s Award · ADSA+ EXPO 2026',
          sub: 'Exhibition · Finals · Paper submission',
          bullets: [
            'Exhibited at ADSA+ EXPO 2026 (Nov 26–27, 2026) and won the Korea AI Association Chair’s Award at the ideathon.',
            'Advanced to the finals of the Kyungpook National University Startup Ideathon and submitted a paper to the Samsung Humantech Paper Awards.'
          ]
        }
      ],
      awardsLabel: 'Awards (6)',
      awards: [
        ['Korea Artificial Intelligence Association Chair’s Award', 'ADSA+ EXPO 2026 Ideathon'],
        ['Excellence Award', 'Joint Software Hackathon'],
        ['Growth and Improvement Scholarship', 'KRW 1,000,000'],
        ['Top Excellence Award', 'School Hackathon'],
        ['Gold Award', 'School Capstone Project'],
        ['Bronze Award', 'School Portfolio Competition']
      ],
      intlLabel: 'International Programs',
      intl: [
        ['G-STEP 2025 (Singapore)', 'English training and IT company visits · Aug 2025'],
        ['Japan High School & IT Visits', 'Joined classes and visited IT companies · Oct 5–9, 2026'],
        ['Silicon Valley Software Study Program (US)', 'Scheduled · Jan 2027']
      ]
    },
    education: {
      title: 'Education',
      items: [
        {
          org: 'Gyeongbuk Software Meister High School',
          date: '2025–2028',
          title: 'Major in Artificial Intelligence',
          sub: 'South Korea',
          bullets: ['Learning AI engineering through team projects (Gotion Agent, chi-go, Folio) and merged open-source contributions (MLX, Haystack, LangChain Docs).']
        }
      ]
    },
    skills: {
      title: 'Technical Skills',
      groups: [
        ['Programming & Backend', ['Python', 'SQL', 'FastAPI', 'Pydantic']],
        ['LLMs & Agents', ['LangGraph', 'Hugging Face Transformers']],
        ['Speech & Document Processing', ['Whisper', 'CTranslate2', 'Silero VAD', 'pdfplumber', 'EasyOCR']],
        ['Databases, Testing & Tools', ['PostgreSQL', 'pgvector', 'pytest', 'Docker', 'GitHub']]
      ]
    },
    contact: {
      title: 'Contact',
      lead: 'Feel free to reach out by email about AI engineering, open-source work, or projects.',
      chips: [
        { label: 'junminn.j@gmail.com', href: 'mailto:junminn.j@gmail.com', ext: false, primary: true },
        { label: 'GitHub ↗', href: 'https://github.com/wkd09', ext: true, primary: false },
        { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/junmin09/', ext: true, primary: false },
        { label: 'Gotion Eval Summary ↗', href: '/writing/gotion-context-eval/', ext: false, primary: false },
        { label: 'Folio Repository ↗', href: 'https://github.com/Folio-Ai-project/Folio', ext: true, primary: false }
      ]
    },
    projects: {
      gotion: {
        num: '01', cat: 'Agent & Context', name: 'Gotion Agent',
        meta: 'Team project · Notes & Quiz Assistant', tocMeta: 'Context · Checks · Eval',
        figVal: '8 → 13 / 15', figSub: 'Pass rate +33.3%p<br>Input tokens -45.7% · Cost -31.8%',
        cardMetrics: '<strong>86.7%</strong> criteria met (13/15) · <strong>-45.7%</strong> input tokens · <strong>-31.8%</strong> est. answer-call cost',
        cardLinks: [{ label: 'Eval notes ↗', href: '/writing/gotion-context-eval/', ext: false }],
        cardDetails: [
          'Recovered dropped quiz <code>result</code> fields from an 8-turn cut by picking relevant history from up to 200 turns.',
          'Split budgets into <strong>chat (2,000 tok) and tool output (1,600 tok)</strong>, plus LangGraph tool filtering and two pre-run checks (Validator, Critic).',
          '<strong>Limits:</strong> Single run of 15 fixed cases using <code>gpt-4o-mini</code> at temperature 0 (p50 -371 ms, p95 +88 ms). Expanding tests and repeated runs are next.'
        ],
        desc: 'Fixed dropped quiz context and user rules in long chats by picking relevant history, splitting token budgets, and adding two checks before tools run.',
        tabs: [
          { id: 'overview', label: '01 Context Manager' },
          { id: 'routing', label: '02 Pre-run Checks' },
          { id: 'evaluation', label: '03 Results' }
        ],
        spreads: [
          {
            id: 'overview', dark: false, layout: 'asym',
            folio: ['01 / Gotion Agent', 'Long-chat Context Design', 'Agent & Context'],
            kicker: '01 — Context Manager',
            title: 'Gotion Agent',
            hed: 'Bringing back lost quiz context by replacing an 8-turn cut with split token budgets',
            specs: [['Type', 'Team project'], ['Stack', projectStacks.gotion]],
            narratives: [
              ['Problem', 'In an agent for notes, quizzes, and memory, asking about question #2 from an earlier quiz failed. The old server kept only the last 8 messages cut to 1,000 characters each and dropped the <code>result</code> field holding the quiz items.'],
              ['Why Not Just Keep More History?', 'A bigger chat window lets long search results push out user rules and costs more tokens. Before adding embedding search and extra latency, I <strong>picked relevant turns from up to 200 past messages</strong> and <strong>split chat (2,000 tok) and tool-output (1,600 tok) budgets</strong> to fix the missing data directly with simple rules.']
            ],
            ledger: [
              ['Candidate Pool', 'Up to 200 turns / session'],
              ['Budget Split', 'Chat 2,000 · Tool 1,600 tok']
            ],
            roleLabel: 'My Role',
            roleText: 'Built the agent pipeline, per-request tool filtering, and Context Manager (turn picking, split budgets, tool-output trimming). The full note and quiz app was built by the team.',
            figTitle: 'Before vs After — Context Builder',
            figLabel: 'Fig 01.1',
            schematic: 'gotionContext',
            stripsCols: 3,
            strips: [
              { accent: true, kicker: '01 · Fix Missing Data', title: 'Keep quiz result fields', body: 'Brings back quiz questions and choices dropped by the 8-turn cut using simple question references.' },
              { accent: false, kicker: '02 · Separate Budgets', title: 'Trim tool outputs separately', body: 'Limits tool results to 1,600 tokens so long search outputs cannot push out earlier chat turns.' },
              { accent: false, kicker: '03 · Same Context', title: 'Share across Planner & Answer', body: 'Both planning and final answering read the same context so the two steps stay aligned.' }
            ],
            footnote: 'Cost is calculated from model-reported input, output, and cached tokens.',
            footnoteLink: { label: 'Eval record ↗', href: '/writing/gotion-context-eval/', ext: false }
          },
          {
            id: 'routing', dark: false, layout: 'stacked',
            folio: ['01 / Gotion Agent', 'Tool Selection & Pre-run Checks', 'Safety'],
            kicker: '01 — Pre-run Checks',
            title: 'Separating tool choice<br>from plan checks',
            files: 'agent/core/graph.py · validator.py · critic.py',
            topCols: [
              ['01 · Why narrow tools first?', 'Sending every tool (like note search and quiz creation) at once forces the Planner to think about both which tools exist and what order to run them in. Picking allowed tools first (<code>Route → Policy</code>) keeps the prompt smaller and clearer.'],
              ['02 · Two checks before running', 'Model plans never run right away. Fast code checks (<strong>Validator</strong>) first verify the allowed list, required inputs, and step links. Then <strong>Critic</strong> checks whether a valid-looking plan actually matches what the user asked before it reaches the Executor.']
            ],
            figTitle: 'Full Flow — Request → Allowed Tools → Two Checks → Run',
            figLabel: 'Fig 01.2',
            schematic: 'gotionRouting',
            stripsCols: 3,
            strips: [
              { accent: false, kicker: 'agent/core/graph.py', title: 'State graph & tool filtering', body: 'Route and Policy filter the Registry so the Planner sees only allowed tools for that request.' },
              { accent: true, kicker: 'agents/validator.py', title: 'Rule-based code checks', body: 'Blocks unallowed tools, missing required inputs, and broken step links before anything runs.' },
              { accent: true, kicker: 'agents/critic.py', title: 'Intent & order review', body: 'Catches plans that pass format checks but call tools in an order that does not match the request.' }
            ],
            footnote: 'Tool filtering and the two checks are implemented in code; standalone routing accuracy was not measured in this test.',
            footnoteLink: { label: 'Related record ↗', href: '/writing/gotion-context-eval/', ext: false }
          },
          {
            id: 'evaluation', dark: true, layout: 'asym-eval',
            folio: ['01 / Gotion Agent', 'Evaluation · 15 Multi-turn Cases', 'Benchmark'],
            kicker: '01 — Results',
            title: 'Gotion Eval',
            hed: 'Pass rate rose to 86.7% while input tokens dropped by 45.7%',
            heroStat: {
              label: 'Answer Criteria Met',
              num: '8 → 13',
              unit: '/ 15 cases (+33.3%p)',
              subs: [
                ['-45.7%', 'Input tokens (17.5k → 9.5k)'],
                ['-31.8%', 'Est. answer-call cost']
              ]
            },
            narratives: [
              ['What Stayed Fixed', 'The rule-based Planner, Critic, Executor, and answer model (<code>gpt-4o-mini-2024-07-18</code>, temperature 0) stayed identical. <strong>Only the chat context sent to the answer tool changed.</strong>'],
              ['Trade-off & Next Steps', 'Median speed (p50) improved by <code>-371 ms</code>, while p95 rose by <code>+88 ms</code>. Since this was one run of 15 cases, next steps are adding more scenarios, repeating runs, and testing other <code>2,000 / 1,600</code> budget splits.']
            ],
            ledger: [
              ['Model', 'gpt-4o-mini-2024-07-18'],
              ['Run Setting', 'temperature 0 · single run'],
              ['Commits', 'be5324d → c1eb066']
            ],
            figTitle: 'Before vs After — Measured Metrics',
            figLabel: 'Fig 01.3',
            bars: [
              { label: 'Answer criteria pass rate (required facts & format)', delta: '+33.3%p (8/15 → 13/15)', before: ['Before', 53.3, '53.3%'], after: ['After', 86.7, '86.7%'] },
              { label: 'Model-reported input token total', delta: '-45.7% (-8,026 tok)', before: ['Before', 100, '17,577'], after: ['After', 54.3, '9,551'] },
              { label: 'Median response latency (p50)', delta: '-371 ms (-23.2%)', before: ['Before', 100, '1,596 ms'], after: ['After', 76.8, '1,225 ms'] }
            ],
            tables: [
              {
                headers: ['Metric', 'Before', 'After', 'Change'],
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
              { accent: true, kicker: 'Remaining Failure 01', title: 'Wrong answer language', body: 'Context was recovered for an English follow-up question, but the final answer still came back in Korean.' },
              { accent: false, kicker: 'Remaining Failure 02', title: 'Overly long reply on repeated text', body: 'A repeated, low-value chat caused an overly long answer that broke format checks and pushed p95 slightly higher.' }
            ],
            footnote: 'Single run of 15 fixed cases (<code>be5324d</code> → <code>c1eb066</code>). Does not include live DB search or LLM Planner. Cost reflects answer calls only; production reliability needs more testing.',
            footnoteLink: { label: 'Summary ↗', href: '/writing/gotion-context-eval/', ext: false }
          }
        ]
      },

      folio: {
        num: '03', cat: 'Document AI & Backend', name: 'Folio',
        meta: 'Team project · AI Server · Jan–Apr 2026', tocMeta: 'Shared Format · Parallel Run',
        figVal: 'One Schema', figSub: 'Shared PDF/image blocks<br>3 parallel review tasks',
        cardMetrics: '<strong>page · text · bbox</strong> shared format · <strong>3 workers</strong> in parallel',
        cardLinks: [{ label: 'Repository ↗', href: 'https://github.com/Folio-Ai-project/Folio', ext: true }],
        cardDetails: [
          'Normalized PDF (<code>pdfplumber</code>) and image (<code>EasyOCR</code>) outputs into <code>page + text + bbox</code> tokens for <code>_tokens_to_blocks</code> and Pydantic response models.',
          'Kept the core analysis sequential and ran company recommendations, portfolio reviews, and growth roadmaps across 3 threads via <code>ThreadPoolExecutor(max_workers=3)</code>.',
          '<strong>Limits:</strong> Uses an all-wait join for one consistent <code>consulting</code> response; matched sequential-vs.-parallel timing deltas are omitted without baseline logs.'
        ],
        desc: 'Turned different PDF (pdfplumber) and image (EasyOCR) outputs into one shared page-token format and ran 3 independent review steps in parallel.',
        tabs: [
          { id: 'overview', label: '01 Shared Format' },
          { id: 'parallel', label: '02 Parallel Run' }
        ],
        spreads: [
          {
            id: 'overview', dark: false, layout: 'asym',
            folio: ['02 / Folio', 'PDF & Image Input Cleanup', 'Document AI'],
            kicker: '02 — Shared Format',
            title: 'Folio',
            hed: 'Turning different PDF and image outputs into one shared token format',
            specs: [['Type', 'Team project'], ['Stack', projectStacks.folio]],
            narratives: [
              ['Problem', 'Uploaded portfolios use <code>pdfplumber</code> for PDFs and <code>EasyOCR</code> for images. Sending their raw, different outputs directly forces file-type checks into layout grouping and every prompt after that.'],
              ['Why One Shared Format?', 'Right at the start, both tools convert into the same <strong>page + text + bbox</strong> tokens. That way <code>_tokens_to_blocks</code> and later analysis steps do not need to care where the text came from, and outputs fit straight into Pydantic models.']
            ],
            ledger: [
              ['PDF Tool', 'pdfplumber (text & coords)'],
              ['Image OCR', 'EasyOCR (text & bbox)'],
              ['Output Check', 'Pydantic models']
            ],
            roleLabel: 'My Role',
            roleText: 'AI Server / Backend document input cleanup, analysis prompts, Pydantic response models, and API integration.',
            figTitle: 'Input Cleanup — Different Files → Page Tokens → Layout Blocks',
            figLabel: 'Fig 02.1',
            schematic: 'folioContract',
            rawCodes: [
              ['Input Example — Sample Page Tokens', `{ "page": 1, "tokens": [\n  { "text": "API",    "bbox": [48, 24, 75, 40] },\n  { "text": "Design", "bbox": [82, 24, 132, 40] }\n]}`],
              ['Output Example — Grouped Block', `[{\n  "block_id": 0,\n  "text": "API Design"\n}]`]
            ],
            stripsCols: 3,
            strips: [
              { accent: true, kicker: '01 · Hide Differences', title: 'Isolate tool differences', body: 'PDF and image quirks stay at the input step so later prompts read just one format.' },
              { accent: false, kicker: '02 · Group by Position', title: 'Merge nearby boxes', body: '<code>_tokens_to_blocks</code> groups nearby <code>bbox</code> tokens into readable layout blocks.' },
              { accent: false, kicker: '03 · Check Output', title: 'Pydantic format guard', body: 'Checks every LLM answer against fixed keys and types so API clients get reliable data.' }
            ],
            footnote: 'Box grouping in <code>_tokens_to_blocks</code> was checked with sample tokens. OCR accuracy and LLM truthfulness need separate testing.',
            footnoteLink: { label: 'pipeline.py ↗', href: 'https://github.com/Folio-Ai-project/Folio/blob/main/ai_server/engines/pipeline.py', ext: true }
          },
          {
            id: 'parallel', dark: false, layout: 'stacked',
            folio: ['02 / Folio', 'Core First, Then Parallel Tasks', 'Fan-out / Fan-in'],
            kicker: '02 — Parallel Run',
            title: 'Core analysis first,<br>then 3 tasks in parallel',
            files: 'ai_server/engines/pipeline.py',
            topCols: [
              ['01 · Why run only part in parallel?', '<strong>Company fit, portfolio review, and growth roadmap</strong> all read the structured portfolio and core analysis, not each other. Running the core step first and launching only those 3 calls via <code>ThreadPoolExecutor(max_workers=3)</code> runs the independent steps concurrently without extra orchestration tools.'],
              ['02 · Current limit & next steps', 'This version waits for all 3 tasks (All-Wait Join) to return one consistent <code>consulting</code> response, so total time follows the slowest task. Partial-success replies and matched sequential-vs.-parallel timing tests are next.']
            ],
            figTitle: 'Execution Flow — Sequential Core → 3 Parallel Tasks → Combined Response',
            figLabel: 'Fig 02.2',
            schematic: 'folioParallel',
            stripsCols: 3,
            strips: [
              { accent: true, kicker: 'Output Key 01', title: 'recommended_companies', body: 'Creates matching company ideas in its own thread from the core analysis.' },
              { accent: true, kicker: 'Output Key 02', title: 'portfolio_review', body: 'Reads the same core summary to write strengths and weak points at the same time.' },
              { accent: false, kicker: 'Output Key 03 · Limit', title: 'roadmap & All-Wait Join', body: 'Joins all 3 outputs into <code>consulting</code> once done; partial results are not supported yet.' }
            ],
            footnote: 'Flow verified in public source code; exact speedup numbers are left out because matched sequential baseline logs are not available.',
            footnoteLink: { label: 'Folio Repo ↗', href: 'https://github.com/Folio-Ai-project/Folio', ext: true }
          }
        ]
      },

      chigo: {
        num: '02', cat: 'Speech AI & Speed', name: 'chi-go',
        meta: 'Team project · Golf Voice Command API', tocMeta: 'Speech · CPU Benchmark',
        figVal: 'p95 -35.1%', figSub: '4,069 → 2,640 ms (CPU INT8)<br>31/37 match kept',
        cardMetrics: '<strong>p95 -35.1%</strong> (4,069 → 2,640 ms) · <strong>31/37</strong> command match kept · <strong>3 cuts rejected</strong>',
        cardLinks: [],
        cardDetails: [
          'Filtered silence with <code>Silero VAD</code>, retried once with Korean number hints only when no command was found, and returned confirmation choices to protect the scorecard.',
          'Reused the same-request Whisper <strong>Encoder output</strong> during retry because the Mel audio input is unchanged, saving 1,429 ms on CPU p95 at 31/37 match.',
          '<strong>Rejected & limits:</strong> Rejected 5s cropping (28/37) and un-retrained FFN, channel, and block cuts (11/37, 0/37). Tested on 37 synthetic commands × 3 locally; outdoor speech validation is still needed.'
        ],
        desc: 'Reduced errors in short Korean golf voice commands with one smart retry and a user check step, then tested Encoder caching and model cuts on CPU.',
        tabs: [
          { id: 'overview', label: '01 Speech Pipeline' },
          { id: 'evaluation', label: '02 CPU Benchmark' }
        ],
        spreads: [
          {
            id: 'overview', dark: false, layout: 'asym',
            folio: ['03 / chi-go', 'Korean Voice Commands & Safety', 'Speech AI'],
            kicker: '03 — Speech Pipeline',
            title: 'chi-go',
            hed: 'Preventing short golf command errors with one smart retry and a user check step',
            pullQuote: { main: '“2타” <span class="pq-gloss">(i-ta, 2 strokes)</span> <span class="pq-arrow">→</span> “있다” <span class="pq-gloss">(it-da, “exists”)</span>', sub: 'If a misheard short Korean number is saved right away, the golf scorecard gets corrupted.' },
            narratives: [
              ['Why Filter, Retry Once & Ask?', 'Outdoor silence and noise make Whisper invent text and run slower, so <code>Silero VAD</code> passes only real speech. Adding number hints to every clip skews normal speech and adds delay, so retry runs <strong>only once when no command is found</strong>, and the API returns <strong>confirmation choices</strong> plus the correction log instead of saving scores directly.']
            ],
            ledger: [
              ['Voice Detection', 'Silero VAD + Mel audio features'],
              ['Retry Rule', '1× number hint when missed'],
              ['Correction Log', 'Raw text + how it was fixed']
            ],
            roleLabel: 'My Role',
            roleText: 'Built the FastAPI voice command API, Whisper pipeline, score parsing, conditional retry, and CPU speed tests.',
            figTitle: 'Flow — Voice Check → Whisper → Retry on Miss → User Check',
            figLabel: 'Fig 03.1',
            schematic: 'chigoSignal',
            stripsCols: 3,
            strips: [
              { accent: false, kicker: '01 · Audio Filter', title: 'Send real speech only', body: 'Silero VAD cuts silence and noise before creating Whisper Mel audio features.' },
              { accent: true, kicker: '02 · Smart Retry', title: 'Retry once only on miss', body: 'Adds Korean number hints when no command is found and reuses the Encoder output to save time.' },
              { accent: false, kicker: '03 · User Check', title: 'Protect the scorecard', body: 'Returns checked choices so the user confirms the score instead of saving errors silently.' }
            ],
            footnote: 'The voice API stops at returning choices; final score saving happens in a separate confirmation step in the app.',
            footnoteLink: { label: 'View CPU benchmark →', href: '#evaluation', ext: false }
          },
          {
            id: 'evaluation', dark: true, layout: 'asym-eval',
            folio: ['03 / chi-go', 'Whisper Encoder Cache & Model-Cut Tests', 'CPU Benchmark'],
            kicker: '03 — Speed Benchmark',
            title: 'chi-go',
            hed: 'Same-request Encoder caching cut CPU p95 latency by 35.1% and kept 31/37 command matches',
            heroStat: {
              label: 'CPU API Tail Latency (p95)',
              num: '-35.1%',
              unit: '4,069 → 2,640 ms',
              subs: [
                ['31 / 37', 'Command match kept'],
                ['3 Rejected', 'FFN · channel · block cuts']
              ]
            },
            narratives: [
              ['Kept — Same-request Encoder Cache', 'A retry changes only the Decoder hint while the Mel audio input stays the same. Reusing the Encoder output inside the same request when model and Mel match <strong>kept 31/37 accuracy and cut p95 by 1,429 ms</strong>.'],
              ['Rejected — 5s Crop & Model Cuts', 'A 5s input crop dropped accuracy to <code>28/37</code>, and cutting FFN, channels, or blocks without retraining collapsed accuracy to <code>11/37</code> and <code>0/37</code>. All were rejected; only averaging nearby time frames (<code>1,500→750</code>) stayed a future idea.']
            ],
            figTitle: 'Exp A — CPU Command API (CTranslate2 INT8 · 111 Local Requests)',
            figLabel: 'Fig 03.2',
            bars: [
              { label: 'Tail latency (p95) — 1,429 ms faster with the same 31/37 match', delta: '-35.1%', before: ['30s Baseline', 100, '4,069 ms'], after: ['+ Encoder Cache', 64.9, '2,640 ms'] }
            ],
            tables: [
              {
                headers: ['Setting', 'Match', 'p50', 'p95', 'Result'],
                rows: [
                  { cls: '', cells: [['30s baseline', ''], ['31 / 37', 'num'], ['1,700 ms', 'num'], ['4,069 ms', 'num'], ['Baseline', 'num']] },
                  { cls: 'emph', cells: [['30s + same-request Encoder cache', ''], ['31 / 37', 'num acc'], ['1,585 ms', 'num'], ['2,640 ms', 'num acc'], ['Kept', 'num acc']] },
                  { cls: 'dim', cells: [['5s input + 30s retry on miss', ''], ['28 / 37', 'num'], ['459 ms', 'num'], ['2,111 ms', 'num'], ['Lower match', 'num']] }
                ]
              },
              {
                captionTitle: 'Exp B — Whisper small Cuts (PyTorch FP32 · No Retraining)',
                captionFig: 'Encoder Only',
                headers: ['Setting', 'Encoder p50', 'Match', 'Result'],
                rows: [
                  { cls: '', cells: [['Original model', ''], ['530.1 ms', 'num'], ['27 / 37', 'num'], ['Baseline', 'num']] },
                  { cls: 'emph', cells: [['Average nearby time frames · 1,500 → 750', ''], ['282.1 ms', 'num acc'], ['29 / 37', 'num acc'], ['Candidate', 'num acc']] },
                  { cls: 'dim', cells: [['Smaller FFN · 3,072 → 2,048', ''], ['439.8 ms', 'num'], ['11 / 37', 'num'], ['Rejected', 'num']] },
                  { cls: 'dim', cells: [['512 channels / 8 blocks (separate)', ''], ['351.6 / 358.4 ms', 'num'], ['0 / 37 each', 'num'], ['Rejected', 'num']] }
                ]
              }
            ],
            stripsCols: 2,
            strips: [
              { accent: true, kicker: 'Used in App', title: 'Same-request Encoder cache (p95 -35.1%)', body: 'Reuses audio features when model & Mel match, cutting tail latency by 1,429 ms at 31/37 match.' },
              { accent: false, kicker: 'Next Idea', title: 'Time-frame averaging (1,500 → 750)', body: 'Cuts Encoder p50 from 530.1 to 282.1 ms with 29/37 match without retraining.' }
            ],
            footnote: 'Exp A: 37 synthetic commands × 3 (111 local FastAPI requests). Exp B: 37 match cases, 6 clips × 3 speed runs. Different runtimes and scopes; real outdoor speech still needs testing.'
          }
        ]
      }
    }
  }
};
