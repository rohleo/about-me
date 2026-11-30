// ============================================================
//  여기만 수정하면 사이트 내용이 바뀝니다.
//  섹션을 지우려면 해당 배열을 비우세요 ([]). 빈 섹션은 표시되지 않습니다.
// ============================================================
const PROFILE = {
  name: "홍길동 (Gildong Hong)",
  authorName: "Gildong Hong", // 논문 저자 목록에서 밑줄로 강조할 내 이름
  title: "Ph.D. Student / Researcher",
  affiliation: "Department of Computer Science, OO University",
  photo: "assets/profile.svg", // assets 폴더에 사진을 넣고 경로를 바꾸세요
  bio: "여기에 2~4문장 정도의 자기소개를 적습니다. 연구 분야, 관심사, 현재 하고 있는 일 등을 간단히 소개하세요.",
  links: [
    { label: "Email", url: "mailto:you@example.com" },
    { label: "GitHub", url: "https://github.com/rohleo" },
    { label: "Google Scholar", url: "#" },
    { label: "CV (PDF)", url: "#" },
  ],
};

const NEWS = [
  { date: "2026.11", text: "포트폴리오 사이트를 오픈했습니다." },
  { date: "2026.09", text: "OO 학회에 논문이 게재 승인되었습니다." },
];

const EDUCATION = [
  { period: "2024 – 현재", title: "Ph.D. in Computer Science", org: "OO University", detail: "Advisor: Prof. OOO" },
  { period: "2018 – 2024", title: "B.S. in Computer Science", org: "OO University", detail: "" },
];

const EXPERIENCE = [
  { period: "2025.06 – 2025.08", title: "Research Intern", org: "OO Lab / Company", detail: "어떤 일을 했는지 한 줄로 적습니다." },
];

const PUBLICATIONS = [
  {
    year: 2026,
    title: "Paper Title Goes Here",
    authors: "Gildong Hong, Co Author, Prof. Advisor",
    venue: "Conference / Journal Name",
    links: [{ label: "PDF", url: "#" }, { label: "Code", url: "#" }],
  },
];

const PROJECTS = [
  { title: "Project Name", period: "2025", detail: "프로젝트 설명 한두 줄.", links: [{ label: "GitHub", url: "#" }] },
];

const AWARDS = [
  { date: "2025", text: "Best Paper Award, OO Conference" },
];

// 섹션 순서와 메뉴 이름 (원하는 대로 순서 변경 가능)
const SECTIONS = [
  { id: "news", label: "News", type: "dated", items: NEWS },
  { id: "education", label: "Education", type: "timeline", items: EDUCATION },
  { id: "experience", label: "Experience", type: "timeline", items: EXPERIENCE },
  { id: "publications", label: "Publications", type: "publications", items: PUBLICATIONS },
  { id: "projects", label: "Projects", type: "projects", items: PROJECTS },
  { id: "awards", label: "Awards", type: "dated", items: AWARDS },
];
