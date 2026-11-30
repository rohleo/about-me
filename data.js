// ============================================================
//  여기만 수정하면 사이트 내용이 바뀝니다.
//  섹션을 지우려면 해당 배열을 비우세요 ([]). 빈 섹션은 표시되지 않습니다.
// ============================================================
const PROFILE = {
  name: "Leo ROH",
  title: "IT Engineer · SAP / ERP",
  affiliation: "LX PANTOS 경영지원IT팀",
  photo: "assets/profile.png",
  bio:
    "경영학을 전공하며 컴퓨터공학을 복수전공한, 비즈니스와 IT를 함께 이해하는 엔지니어입니다. " +
    "2025년 LX PANTOS ERP IT팀에 입사해 현재 경영지원IT팀에서 SAP FCM 모듈과 PI/PO, 사내 Master Data Management System을 담당하고 있습니다. " +
    "신한DS 인턴십과 금융 SW 아카데미를 거치며 현업 요구사항을 이해하고 시스템으로 풀어내는 일을 즐기게 되었습니다.",
  links: [
    { label: "GitHub", url: "https://github.com/seung-gwang" },
  ],
};

const EXPERIENCE = [
  {
    period: "2025.02 – 현재",
    title: "IT Engineer",
    org: "LX PANTOS 경영지원IT팀 (입사 시 ERP IT팀)",
    detail: [
      "SAP FCM 모듈 및 PI/PO 담당",
      "사내 Master Data Management System 담당",
    ],
  },
  {
    period: "2024.04 – 2024.06",
    title: "Intern",
    org: "신한DS 뱅킹정보팀",
    detail: [
      "신한은행 통합정보시스템 운영·개발",
      "검증되지 않은 매뉴얼이 검색 결과에 노출되는 버그를 테이블 상태 추적으로 원인 분석 후 해결",
      "점검일 90일 초과 매뉴얼 조회 페이지 신규 개발 및 실서버 배포 (부서별 표시, 검색, 페이징)",
    ],
  },
];

const PROJECTS = [
  {
    title: "Magicard",
    period: "2024.01 – 2024.02",
    role: "팀장 · 6인",
    detail: "AI 기반 법인카드 관리 서비스. GitHub Actions + Azure로 CI/CD 파이프라인을 구축하고 AI 기능 백엔드를 구현했습니다. 🏆 프로젝트 우수상",
    tags: ["React", "Spring Boot", "JPA", "PostgreSQL", "Azure", "GitHub Actions"],
    links: [],
  },
  {
    title: "Zeronine",
    period: "2023.11 – 2024.01",
    role: "팀장 · 5인",
    detail: "공동구매 쇼핑몰. 클라우드 DB·웹서버·스토리지를 구축하고 결제 및 소셜 로그인 API를 연동했습니다.",
    tags: ["Spring", "jQuery", "PostgreSQL", "Azure", "AWS"],
    links: [],
  },
  {
    title: "신한은행 점검 대상 매뉴얼 페이지",
    period: "2024",
    role: "신한DS 인턴십",
    detail: "현업 요청으로 기존 솔루션의 한계를 넘어 신규 화면을 설계·개발. 접속 계정 기반 부서 표시, 최종 점검일 비교, 검색과 페이징을 구현했습니다.",
    tags: ["Java", "SQL"],
    links: [],
  },
];

const EDUCATION = [
  { period: "2016.03 – 2024.02", title: "경영학 전공 / 컴퓨터공학 복수전공", org: "중앙대학교", detail: [] },
  { period: "2023.08 – 2024.02", title: "신한DS 금융 SW 아카데미 2기 (950시간)", org: "대한상공회의소 서울기술교육센터", detail: ["웹 풀스택 과정 수료, 두 차례 팀 프로젝트 팀장"] },
  { period: "2022 – 2023", title: "COMP2200 C 언매니지드 프로그래밍 · COMP2300 x86 어셈블리 프로그래밍", org: "POCU 아카데미", detail: [] },
];

const CERTIFICATIONS = [
  { date: "2024.09", text: "정보처리기사 (한국산업인력공단)" },
  { date: "2024.09", text: "SQLD (한국데이터산업진흥원)" },
  { date: "2023.03", text: "TOEIC Speaking Advanced Mid" },
];

const AWARDS = [
  { date: "2024.02", text: "신한DS 금융 SW 아카데미 팀 프로젝트 우수상 (대한상공회의소)" },
];

const SKILLS = [
  { group: "ERP / SAP", items: ["SAP FCM", "SAP PI/PO", "Master Data Management"] },
  { group: "Backend", items: ["Java", "Spring / Spring Boot", "JPA", "C"] },
  { group: "Database", items: ["SQL", "PostgreSQL"] },
  { group: "Frontend", items: ["React", "jQuery"] },
  { group: "Cloud / DevOps", items: ["Azure", "AWS", "GitHub Actions"] },
];

// 섹션 순서와 메뉴 이름 (원하는 대로 순서 변경 가능)
const SECTIONS = [
  { id: "experience", label: "Experience", type: "timeline", items: EXPERIENCE },
  { id: "projects", label: "Projects", type: "projects", items: PROJECTS },
  { id: "skills", label: "Skills", type: "skills", items: SKILLS },
  { id: "education", label: "Education", type: "timeline", items: EDUCATION },
  { id: "certifications", label: "Certifications", type: "dated", items: CERTIFICATIONS },
  { id: "awards", label: "Awards", type: "dated", items: AWARDS },
];
