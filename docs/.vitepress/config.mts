import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'AADF',
  description: 'Autonomous Agent Development Framework — AI-native SDLC',
  base: '/aadf-docs/',
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: 'Guide', link: '/guide/what-is-aadf' },
      { text: 'Architecture', link: '/architecture/overview' },
      { text: 'Agents', link: '/agents/overview' },
      { text: 'GitHub', link: 'https://github.com/aadf-io' },
    ],
    sidebar: [
      {
        text: 'Getting Started',
        items: [
          { text: 'What is AADF?', link: '/guide/what-is-aadf' },
          { text: 'Quick Start', link: '/guide/quick-start' },
          { text: 'Core Concepts', link: '/guide/concepts' },
        ]
      },
      {
        text: 'Architecture',
        items: [
          { text: 'Overview', link: '/architecture/overview' },
          { text: 'Repositories', link: '/architecture/repos' },
          { text: 'State Machine', link: '/architecture/state-machine' },
          { text: 'HITL Gates', link: '/architecture/hitl-gates' },
        ]
      },
      {
        text: 'Agents',
        items: [
          { text: 'Overview', link: '/agents/overview' },
          { text: 'PM Agent', link: '/agents/pm' },
          { text: 'Dev Agent', link: '/agents/dev' },
          { text: 'QA Agent', link: '/agents/qa' },
          { text: 'Deploy Agent', link: '/agents/deploy' },
        ]
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/aadf-io' }
    ],
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2025 AADF'
    }
  }
})
