export const SITE_URL = 'https://idlelink.app';

export type Locale = 'en' | 'ko';

export const defaultLocale: Locale = 'en';

export const locales: Locale[] = ['en', 'ko'];

export const translations = {
  en: {
    site_name: 'IdleLink',
    site_description:
      'Turn your idle PCs into a personal distributed computing network. Run heavy tasks on any machine in your home.',
    nav: {
      features: 'Features',
      pricing: 'Pricing',
      download: 'Download',
      docs: 'Docs',
      blog: 'Blog',
      about: 'About',
    },
    hero: {
      badge: 'v1.0 — Coming Soon',
      headline: 'Your idle PCs, working together.',
      subheadline:
        'IdleLink connects the computers in your home into one distributed powerhouse. Offload encoding, backups, and AI tasks to any idle machine — automatically.',
      cta_primary: 'Get notified at launch',
      cta_secondary: 'See how it works',
      email_placeholder: 'your@email.com',
      email_submit: 'Notify me',
      email_note: 'No spam. One email when v1.0 ships.',
    },
    footer: {
      tagline: 'Idle resources, activated.',
      links_product: 'Product',
      links_company: 'Company',
      links_legal: 'Legal',
      copyright: '2026 IdleLink. All rights reserved.',
    },
    meta: {
      home_title: 'IdleLink — Distributed Computing for Your Home',
      home_description:
        'Turn idle PCs into a personal distributed network. Automatic offloading of encoding, backup, and AI tasks.',
      features_title: 'Features — IdleLink',
      pricing_title: 'Pricing — IdleLink',
      download_title: 'Download — IdleLink',
      about_title: 'About — IdleLink',
      privacy_title: 'Privacy Policy — IdleLink',
      terms_title: 'Terms of Service — IdleLink',
    },
  },
  ko: {
    site_name: 'IdleLink',
    site_description:
      '집에 있는 유휴 PC들을 개인 분산 컴퓨팅 네트워크로 연결하세요. 무거운 작업을 어떤 PC에서든 자동으로 처리합니다.',
    nav: {
      features: '기능',
      pricing: '가격',
      download: '다운로드',
      docs: '문서',
      blog: '블로그',
      about: '소개',
    },
    hero: {
      badge: 'v1.0 — 출시 예정',
      headline: '유휴 PC들이 하나로 일합니다.',
      subheadline:
        'IdleLink는 집 안의 PC들을 하나의 분산 컴퓨팅 네트워크로 연결합니다. 인코딩, 백업, AI 작업을 유휴 PC에 자동으로 분배하세요.',
      cta_primary: '출시 알림 받기',
      cta_secondary: '작동 방식 보기',
      email_placeholder: 'your@email.com',
      email_submit: '알림 신청',
      email_note: '스팸 없음. v1.0 출시 시 이메일 1회.',
    },
    footer: {
      tagline: '유휴 자원을 깨웁니다.',
      links_product: '제품',
      links_company: '회사',
      links_legal: '법적 고지',
      copyright: '2026 IdleLink. All rights reserved.',
    },
    meta: {
      home_title: 'IdleLink — 홈 분산 컴퓨팅',
      home_description:
        '유휴 PC를 개인 분산 네트워크로 변환. 인코딩·백업·AI 작업 자동 분산 처리.',
      features_title: '기능 — IdleLink',
      pricing_title: '가격 — IdleLink',
      download_title: '다운로드 — IdleLink',
      about_title: '소개 — IdleLink',
      privacy_title: '개인정보처리방침 — IdleLink',
      terms_title: '이용약관 — IdleLink',
    },
  },
} as const;

export type TranslationKey = typeof translations.en;

export function t(locale: Locale): TranslationKey {
  return translations[locale] ?? translations[defaultLocale];
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'en' ? 'ko' : 'en';
}

export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale) return path;
  return `/${locale}${path}`;
}
