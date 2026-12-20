import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Yohan Zhou',
  tagline: 'Computational Principles of Mind, Intelligence and Perception',
  favicon: 'img/favicon.ico',
  future: {v4: true},
  url: 'https://yohanlab.vercel.app',
  baseUrl: '/',
  organizationName: 'haveanicedaymydear',
  projectName: 'yohan-ai4science-lab',
  onBrokenLinks: 'throw',
  i18n: {defaultLocale: 'en', locales: ['en']},
  presets: [['classic', {
    docs: {
      sidebarPath: './sidebars.ts',
      editUrl: 'https://github.com/haveanicedaymydear/yohan-ai4science-lab/tree/main/',
    },
    blog: false,
    theme: {customCss: './src/css/custom.css'},
  } satisfies Preset.Options]],
  themeConfig: {
    image: 'img/yohan-profile.webp',
    metadata: [
      {name: 'keywords', content: 'Yohan Zhou, computational neuroscience, NeuroAI, developmental robotics, computational perception, haptics, AI research'},
      {name: 'author', content: 'Yohan Zhou'},
    ],
    colorMode: {defaultMode: 'light', respectPrefersColorScheme: false, disableSwitch: true},
    navbar: {
      title: 'Yohan Zhou',
      hideOnScroll: false,
      items: [
        {to: '/#research', label: 'Research', position: 'left'},
        {to: '/#projects', label: 'Projects', position: 'left'},
        {to: '/#about', label: 'Education', position: 'left'},
        {type: 'docSidebar', sidebarId: 'tutorialSidebar', label: 'Notes', position: 'left'},
        {href: '/cv/Yohan_Zhou_CV.pdf', label: 'CV', position: 'right', target: '_blank'},
        {href: 'https://www.linkedin.com/in/yohan-zhou/', label: 'LinkedIn', position: 'right'},
        {href: 'https://github.com/haveanicedaymydear', label: 'GitHub', position: 'right'},
      ],
    },
    footer: {style: 'light', copyright: '© ' + new Date().getFullYear() + ' Yohan Zhou · Academic homepage'},
    prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
  } satisfies Preset.ThemeConfig,
};
export default config;
