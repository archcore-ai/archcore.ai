import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { LINKS } from "@/lib/links";

export function PluginPillarsSection() {
  const { _ } = useLingui();
  const commands = [
    {
      command: "/archcore:init",
      outcome: _(
        msg`Read the repository and create its initial project documents.`
      ),
    },
    {
      command: "/archcore:plan",
      outcome: _(
        msg`Scope a feature or refactor before implementation. It also takes a decision you already made or existing code to describe.`
      ),
    },
    {
      command: "/archcore:review",
      outcome: _(
        msg`Check the branch against recorded decisions and rules, and flag stale documents. It also asks for your verdict on each open proposal and closes finished plans.`
      ),
    },
  ];
  return (
    <section id="how-it-works">
      <h2>
        <Trans>What the plugin adds</Trans>
      </h2>
      <p>
        <Trans>
          Ask in plain language, or use these three shortcuts in order: init,
          plan, review. Between plan and review you need no command: say what
          you decided, and your agent records it.
        </Trans>
      </p>
      <ol>
        {commands.map((row) => (
          <li key={row.command}>
            <code>{row.command}</code>
            <p>{row.outcome}</p>
          </li>
        ))}
      </ol>
      <section id="problem">
        <h3>
          <Trans>Context between commands</Trans>
        </h3>
        <p>
          <Trans>
            Session hooks provide a recap of project decisions and work in
            progress. On hosts with pre-write hooks, applicable rules and specs
            arrive before edits. Other hosts read project context through MCP.
          </Trans>
        </p>
      </section>
      <div className="product-resource-links">
        <a
          href="https://docs.archcore.ai/start/install/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Trans>Plugin docs</Trans> ↗
        </a>
        <a href={LINKS.pluginRepo} target="_blank" rel="noopener noreferrer">
          <Trans>Plugin repo</Trans> ↗
        </a>
      </div>
    </section>
  );
}
