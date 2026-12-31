
// @ts-check

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  // ==============================
  // SITE INFORMATION
  // ==============================

  title: 'Santha K',
  tagline: 'PostgreSQL Database Engineer | SAP-FI | Technology',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  // ==============================
  // GITHUB PAGES
  // ==============================

  url: 'https://santhakb.github.io',
  baseUrl: '/docs/',

  organizationName: 'Santhakb',
  projectName: 'docs',

  onBrokenLinks: 'throw',

  // ==============================
  // INTERNATIONALIZATION
  // ==============================

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // ==============================
  // MARKDOWN / MERMAID
  // ==============================

  markdown: {
    mermaid: true,
  },

  // ==============================
  // THEMES / LOCAL SEARCH
  // ==============================

  themes: [
    '@docusaurus/theme-mermaid',

    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en'],

        indexDocs: true,
        indexBlog: true,
        indexPages: true,

        searchBarPosition: 'right',
        searchBarShortcut: true,

        searchResultLimits: 8,
        searchResultContextMaxLength: 50,

        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  // ==============================
  // PRESETS
  // ==============================

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.js',

          editUrl:
            'https://github.com/Santhakb/doc/tree/main/',
        },

        blog: {
          showReadingTime: true,

          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },

          editUrl:
            'https://github.com/Santhakb/doc/tree/main/',

          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },

        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  // ==============================
  // THEME CONFIGURATION
  // ==============================

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',

    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },

    mermaid: {
      theme: {
        light: 'neutral',
        dark: 'forest',
      },
    },

    // ==============================
    // NAVIGATION BAR
    // ==============================

    navbar: {
      title: 'About Me',

      items: [
        // SAP FI
        {
          type: 'docSidebar',
          sidebarId: 'sapFiSidebar',
          position: 'left',
          label: 'SAP-FI',
        },

        // SAP CO
        {
          type: 'docSidebar',
          sidebarId: 'sapCoSidebar',
          position: 'left',
          label: 'SAP-CO',
        },

        // BLOG
        {
          to: '/blog',
          label: 'Blog',
          position: 'left',
        },

        // GITHUB
        {
          href: 'https://github.com/Santhakb',
          label: 'GitHub',
          position: 'right',
          className: 'githubLink',
        },

        // YOUTUBE
        {
          href: 'https://www.youtube.com/@santhak.b',
          label: 'YouTube',
          position: 'right',
          
        },
      ],
    },

    // ==============================
    // CODE HIGHLIGHTING
    // ==============================

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;
