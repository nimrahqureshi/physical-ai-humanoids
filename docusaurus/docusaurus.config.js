/** @type {import('@docusaurus/types').Config} */
module.exports = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'From Digital Brains to Embodied Intelligence',

  // ✅ GitHub Pages URL
  url: 'https://nimrahqureshi.github.io',

  // ✅ MUST be repo name
  baseUrl: '/physical-ai-humanoids/',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  favicon: 'img/favicon.ico',

  // ✅ GitHub org/user name
  organizationName: 'nimrahqureshi',

  // ✅ GitHub repo name
  projectName: 'physical-ai-humanoids',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          // ✅ Docs live at site root
          routeBasePath: '/',

          sidebarPath: require.resolve('./sidebars.js'),

          editUrl:
            'https://github.com/nimrahqureshi/physical-ai-humanoids/edit/main/docusaurus/',
        },

        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],
};
