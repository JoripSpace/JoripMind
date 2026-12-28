export const cmsConfig = {
  id: 'jorip-mind',
  name: 'JORIP MIND · JoripCMS',
  adminTitle: 'JORIP MIND · JoripCMS',
  adminDescription: '홈페이지 운영 및 콘텐츠 관리',
  adminBaseUrl: 'https://jorip-mind.joripspace.run/admin',
  emailDomain: 'jorip-mind.joripspace.run',
  lmsVideoProviders: ['youtube', 'vimeo', 'cloudflare-stream'],
  modules: [
    'dashboard',
    'users',
    'inquiries',
    'cases',
    'faqs',
    'posts',
    'forms',
    'shop',
    'lms',
    'media',
    'audit',
    'operations',
    'modules',
    'settings',
  ],
} as const;

export type CmsModuleId = (typeof cmsConfig.modules)[number];

