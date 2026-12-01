export const SITE = {
  // TODO: replace with the real blog name and author.
  title: '운영 노트',
  description: '클라우드 운영 플랫폼을 만들며 배운 것, AX 플랫폼, AI를 위한 기초 CS를 기록합니다.',
  author: 'jwjoung',
  lang: 'ko',
  github: 'https://github.com/jwjoung',
  // Comments live in GitHub Discussions. Announcements: only the owner and giscus can open threads.
  giscus: {
    repo: 'jwjoung/jwjoung.github.io',
    repoId: 'R_kgDOWCYJ4w',
    category: 'Announcements',
    categoryId: 'DIC_kwDOWCYJ484DMXzX',
  },
} as const;

export const PILLARS = {
  'field-notes': {
    label: '현업 노트',
    summary: 'MSP와 클라우드 운영 플랫폼 개발에서 겪은 문제, 판단, 배운 점.',
  },
  ax: {
    label: 'AX',
    summary: 'AI를 조직과 운영 플랫폼에 실제로 붙이는 과정. 에이전트, 거버넌스, 평가.',
  },
  'ai-cs': {
    label: 'AI 기초 CS',
    summary: '토큰, 임베딩, 어텐션, 추론 서빙을 인프라 엔지니어의 눈으로 다시 이해하기.',
  },
  til: {
    label: 'TIL',
    summary: '짧게 남기는 오늘 배운 것.',
  },
} as const;

export type PillarId = keyof typeof PILLARS;
export const PILLAR_IDS = Object.keys(PILLARS) as [PillarId, ...PillarId[]];
