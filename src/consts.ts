export const SITE_TITLE = '简记';
export const SITE_DESCRIPTION = '干净、快速的 Markdown 静态博客。';
export const SITE_LANG = 'zh-CN';

export const NAV_ITEMS = [
  { href: '/', label: '首页', labelEn: 'Home' },
  { href: '/archive/', label: '归档', labelEn: 'Archive' },
  { href: '/tags/', label: '标签', labelEn: 'Tags' },
  { href: '/about/', label: '关于', labelEn: 'About' },
  { href: '/rss.xml', label: 'RSS', labelEn: 'RSS' },
] as const;
