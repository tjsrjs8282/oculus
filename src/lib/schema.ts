import type { FaqItem } from '@/data/setup';
import { site } from '@/data/site';

interface PageInfo {
  /** 이 페이지의 대표 주소(canonical) */
  url: string;
  /** 홈의 대표 주소 */
  home: string;
  title: string;
  description: string;
  faq?: FaqItem[] | undefined;
}

/**
 * 검색엔진과 AI 답변이 이 사이트를 바르게 인용하도록 싣는 구조화 데이터(JSON-LD).
 * 화면에 보이는 내용만 담는다. 비공식 팬 사이트라 제품·판매가·평점(Product·Offer·Rating)은 넣지 않는다.
 */
export function pageSchema({ url, home, title, description, faq }: PageInfo): string {
  const graph = [
    {
      '@type': 'WebSite',
      '@id': `${home}#website`,
      url: home,
      name: site.name,
      alternateName: site.fullName,
      description: site.description,
      inLanguage: 'ko',
      publisher: { '@type': 'Person', name: site.author },
    },
    {
      '@type': faq ? ['WebPage', 'FAQPage'] : 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: 'ko',
      isPartOf: { '@id': `${home}#website` },
      ...(faq && {
        mainEntity: faq.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      }),
    },
  ];
  // </script> 로 태그가 일찍 닫히지 않게 < 만 바꿔 둔다.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll(
    '<',
    '\\u003c',
  );
}
