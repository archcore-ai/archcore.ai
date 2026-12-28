export const LINKS = {
  pluginRepo: "https://github.com/archcore-ai/archcore",
  cliRepo: "https://github.com/archcore-ai/archcore",
  org: "https://github.com/archcore-ai",
  docs: "https://docs.archcore.ai/",
  docsQuickstart: "https://docs.archcore.ai/start/quick-start/",
  docsMigrate: "https://docs.archcore.ai/guides/commands/#import-existing-instructions",
  docsSupportedHosts: "https://docs.archcore.ai/guides/connect-your-agent/#supported-hosts",
  // The anchor lives on the install page; connect-your-agent has no #install-per-host.
  docsInstallPerHost: "https://docs.archcore.ai/start/install/#install-per-host",
  docsAgentIntegrations: "https://docs.archcore.ai/guides/connect-your-agent/",
  supportedAgents:
    "https://github.com/archcore-ai/archcore/blob/dev/cli/README.md",
  cursorDirectory: "https://cursor.directory/plugins/archcore",
  discord: "https://discord.gg/5YC8pdjD",
  x: "https://x.com/archcore_ai",
  telegram: "https://t.me/archcore_ai",
} as const;

export const INTERNAL_LINKS = {
  home: "/",
  plugin: "/plugin/",
  cli: "/cli/",
  howToUse: "/how-to-use/",
  privacy: "/privacy/",
  security: "/security/",
  blog: "/blog/",
  learn: "/learn/",
  integrations: "/integrations/",
  repoMemory: "/learn/repo-memory/",
  harnessEngineering: "/learn/harness-engineering/",
  // Root-level reference pages, one canonical owner per query cluster.
  contextEngineering: "/context-engineering/",
  specDrivenDevelopment: "/spec-driven-development/",
  projectContext: "/project-context/",
  gitNativeContext: "/git-native-context/",
  mcp: "/mcp/",
  // Per-host integration pages, same collection and same rule.
  claudeCode: "/claude-code/",
  cursor: "/cursor/",
  codex: "/codex/",
  githubCopilot: "/github-copilot/",
  geminiCli: "/gemini-cli/",
} as const;

export const ANCHORS = {
  top: "#top",
  // The hero install block is one path, so #install-cli / #install-plugin are
  // gone with the tabs they pre-selected (see hero-section.tsx).
  install: "#install",
  compare: "#problem",
  whyArchcore: "#why-archcore",
  faq: "#faq",
} as const;
