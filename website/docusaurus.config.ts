import {themes as prismThemes} from 'prism-react-renderer';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'DSA Archive',
  tagline: 'C++ problem solving, explained one approach at a time.',
  favicon: 'img/dsa-mark.svg',
  future: {v4: true},
  url: 'https://afzal14786.github.io',
  baseUrl: '/DSA-Prep/',
  organizationName: 'Afzal14786',
  projectName: 'DSA-Prep',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  i18n: {defaultLocale: 'en', locales: ['en']},
  presets: [
    [
      'classic',
      {
        docs: {
          path: '.generated/docs',
          routeBasePath: 'learn',
          sidebarPath: './sidebars.ts',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: false,
      disableSwitch: false,
    },
    navbar: {
      title: 'DSA Archive',
      logo: {alt: 'DSA Archive mark', src: 'img/dsa-mark.svg'},
      items: [
        {to: '/learn/archive-overview', label: 'Topics', position: 'left'},
        {to: '/explore', label: 'Solutions', position: 'left'},
        {
          href: 'https://github.com/Afzal14786/DSA-Prep',
          label: 'Source',
          position: 'right',
        },
      ],
    },
    footer: {style: 'light'},
    prism: {theme: prismThemes.github, darkTheme: prismThemes.vsDark},
  } satisfies Preset.ThemeConfig,
};

export default config;
