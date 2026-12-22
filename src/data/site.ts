export const site = {
  name: 'oculus',
  /** 공유 미리보기·검색 결과에서 공식 사이트로 오해하지 않도록 쓰는 전체 이름 */
  fullName: 'oculus 비공식 팬 사이트',
  title: '메타 퀘스트 3·3S 비교와 설정 안내 | oculus 비공식 팬 사이트',
  description:
    '메타 퀘스트(Meta Quest) 3와 3S의 사양·가격 비교, 추천 게임, PC VR 연결, 첫 설정 7단계를 한곳에 모은 비공식 팬 사이트예요.',
  repo: 'https://github.com/tjsrjs8282/oculus',
  author: 'tjsrjs8282',
  /** 가격·사양·뉴스를 마지막으로 확인한 시점 */
  verifiedAt: '2026년 11월',
} as const;

export interface NavItem {
  href: string;
  label: string;
}

export const nav: NavItem[] = [
  { href: 'quest.html', label: 'Meta Quest 3·3S' },
  { href: 'pc-vr.html', label: 'PC VR' },
  { href: 'setup.html', label: '설정 가이드' },
  { href: 'games.html', label: '게임' },
  { href: 'oculus.html', label: '소개' },
];

/** 2020년 버전의 'Rift S 개요 / 지원 PC / 설정' 탭을 잇는 제품 하위 메뉴 */
export const productNav: NavItem[] = [
  { href: 'quest.html', label: '개요' },
  { href: 'pc-vr.html', label: 'PC VR 연결' },
  { href: 'setup.html', label: '설정 가이드' },
];

/** 구매·지원은 모두 Meta 공식 채널로 보낸다. (2026-11 접속 확인) */
export const official = {
  store: 'https://www.meta.com/kr/quest/',
  quest3: 'https://www.meta.com/kr/quest/quest-3/',
  quest3s: 'https://www.meta.com/kr/quest/quest-3s/',
  accessories: 'https://www.meta.com/kr/quest/accessories/',
  help: 'https://www.meta.com/help/quest/',
  developers: 'https://developers.meta.com/horizon/',
  youtube: 'https://www.youtube.com/@metavr',
  pricing: 'https://www.meta.com/blog/update-meta-quest-pricing/',
} as const;
