// @ts-check
const { themes } = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
module.exports = {
  title: 'MyDash Docs',
  tagline: 'Turn your own database into a working business dashboard.',
  favicon: 'img/logo.svg',
  url: 'https://websvcin.github.io',
  baseUrl: '/mydash/',
  organizationName: 'websvcin',
  projectName: 'mydash',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  onBrokenMarkdownLinks: 'throw',
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [['classic', {
    docs: { sidebarPath: require.resolve('./sidebars.js'), routeBasePath: '/' },
    blog: false,
    theme: { customCss: require.resolve('./src/css/custom.css') },
  }]],
  themeConfig: {
    colorMode: { respectPrefersColorScheme: true },
    navbar: {
      title: 'MyDash Docs',
      logo: { alt: 'MyDash', src: 'img/logo.svg' },
      items: [
        { to: '/install', label: 'Install', position: 'left' },
        { to: '/use/databases', label: 'Use it', position: 'left' },
        { to: '/operate/troubleshooting', label: 'Troubleshooting', position: 'left' },
        { href: 'https://github.com/websvcin/mydash/releases', label: 'Download', position: 'right' },
        { href: 'https://github.com/websvcin/mydash', label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        { title: 'MyDash', items: [{ label: 'Install', to: '/install' }, { label: 'First-run setup', to: '/setup/first-run' }, { label: 'Changelog', to: '/changelog' }] },
        { title: 'It works with', items: [{ label: 'LoginLink', href: 'https://websvcin.github.io/loginlink/' }, { label: 'CrudApi', href: 'https://websvcin.github.io/crudapi/' }] },
        { title: 'Contact', items: [{ label: 'sales@websvc.in', href: 'mailto:sales@websvc.in' }, { label: '+91 63638 58568', href: 'tel:+916363858568' }, { label: 'websvc.in', href: 'https://websvc.in' }] },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} WebSvc.`,
    },
    prism: { theme: themes.github, darkTheme: themes.dracula, additionalLanguages: ['bash', 'json', 'yaml', 'nginx', 'ini', 'docker'] },
  },
};
