module.exports = {
  docsSidebar: [
    'index',
    'how-it-works',
    'before-you-start',
    { type: 'category', label: 'Install', link: { type: 'doc', id: 'install/index' }, collapsed: false,
      items: ['install/docker', 'install/render', 'install/plesk', 'install/cpanel', 'install/own-server', 'install/vercel', 'install/netlify', 'install/https'] },
    'setup/first-run',
    { type: 'category', label: 'Use it', items: ['use/databases', 'use/home', 'use/records', 'use/forms', 'use/upload', 'use/deleting', 'use/layout', 'use/build-an-app', 'use/account'] },
    { type: 'category', label: 'People and access', items: ['people/organizations', 'people/access', 'people/roles', 'people/row-rules', 'people/personas'] },
    { type: 'category', label: 'Run it', items: ['operate/settings', 'operate/backup', 'operate/upgrade', 'operate/health', 'operate/troubleshooting'] },
    { type: 'category', label: 'Reference', items: ['reference/security', 'reference/what-is-stored', 'reference/keys', 'reference/limits', 'reference/works-with'] },
    'faq',
    'changelog',
    'support',
  ],
};
