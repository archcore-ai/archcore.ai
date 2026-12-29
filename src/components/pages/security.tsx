import { GuidePageLayout } from "@/components/guide-page-layout";
import { productCopy } from "@/data/product-copy";
import { usePageMeta } from "@/hooks/use-page-meta";
import { msg } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { useLingui } from "@lingui/react";

const REPO = "https://github.com/archcore-ai/archcore";

export function SecurityPage() {
  const { _ } = useLingui();

  usePageMeta({
    title: _(msg`Security: what the Archcore CLI does and how to verify it`),
    description: _(productCopy.securityDescription),
    canonical: "/security/",
  });

  return (
    <GuidePageLayout
      outline={[
        { id: "source", label: _(msg`Read the source`) },
        { id: "verify", label: _(msg`Verify the binary`) },
        { id: "network", label: _(msg`What it connects to`) },
        { id: "updates", label: _(msg`How it updates itself`) },
        { id: "limits", label: _(msg`What we do not cover yet`) },
        { id: "remove", label: _(msg`Remove Archcore`) },
        { id: "report", label: _(msg`Report a vulnerability`) },
      ]}
      cta={null}
    >
      <h1>
        <Trans>Security</Trans>
      </h1>
      <p>
        <Trans>
          Archcore installs a binary on your machine. You should not have to
          take our word for what is in it. This page shows how to check where
          the binary came from, what it connects to, and how to turn that off.
        </Trans>
      </p>

      <section id="source">
        <h2>
          <Trans>Read the source</Trans>
        </h2>
        <p>
          <Trans>
            The CLI and the plugin are open source under Apache 2.0. The CLI
            source is in{" "}
            <a href={`${REPO}/tree/dev/cli`}>cli/ on the dev branch</a>. The
            main branch carries only the published plugin.
          </Trans>
        </p>
        <p>
          <Trans>
            GitHub Actions builds every release from a tagged commit. The{" "}
            <a href={`${REPO}/blob/dev/.github/workflows/release.yml`}>
              release workflow
            </a>{" "}
            is public too. Every pull request is scanned for known
            vulnerabilities with govulncheck.
          </Trans>
        </p>
      </section>

      <section id="verify">
        <h2>
          <Trans>Verify the binary</Trans>
        </h2>
        <p>
          <Trans>
            Every release after v0.18.0 carries a signed build attestation. It
            states which commit and which workflow produced the file. To check
            the installed binary, use the{" "}
            <a href="https://cli.github.com">GitHub CLI</a>.
          </Trans>
        </p>
        <p>
          <Trans>On macOS, Linux, or WSL:</Trans>
        </p>
        <pre>
          <code>{`gh attestation verify "$(command -v archcore)" -R archcore-ai/archcore`}</code>
        </pre>
        <p>
          <Trans>On Windows, in PowerShell:</Trans>
        </p>
        <pre>
          <code>{`gh attestation verify (Get-Command archcore).Source -R archcore-ai/archcore`}</code>
        </pre>
        <p>
          <Trans>
            If the check fails for a release after v0.18.0, do not run the file.
            Report it to us.
          </Trans>
        </p>
      </section>

      <section id="network">
        <h2>
          <Trans>What it connects to</Trans>
        </h2>
        <p>
          <Trans>
            The CLI works with your documents locally. It connects to the
            network in these cases:
          </Trans>
        </p>
        <table>
          <thead>
            <tr>
              <th>
                <Trans>Host</Trans>
              </th>
              <th>
                <Trans>Why</Trans>
              </th>
              <th>
                <Trans>Turn it off</Trans>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>github.com</code>
              </td>
              <td>
                <Trans>Finds and downloads a new release</Trans>
              </td>
              <td>
                <code>ARCHCORE_NO_AUTO_UPDATE=1</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>edge.archcore.ai</code>
              </td>
              <td>
                <Trans>Sends one event per update attempt</Trans>
              </td>
              <td>
                <code>DO_NOT_TRACK=1</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>raw.githubusercontent.com</code>
              </td>
              <td>
                <Trans>
                  Moves a plugin installed under an old repository name
                </Trans>
              </td>
              <td>
                <Trans>Runs only for those installs</Trans>
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          <Trans>
            An event carries the version, the platform, the update result, and a
            random install ID. It carries no document content, file path, or
            repository name. The install script sends a similar event. The{" "}
            <a href="/privacy/">privacy policy</a> lists every field. Your
            coding agent makes its own connections, and its own policy covers
            them.
          </Trans>
        </p>
      </section>

      <section id="updates">
        <h2>
          <Trans>How it updates itself</Trans>
        </h2>
        <p>
          <Trans>
            The CLI can replace itself with a newer release while your agent
            runs it. It checks at most once per 24 hours. To stop this, set{" "}
            <code>ARCHCORE_NO_AUTO_UPDATE=1</code> in the environment your agent
            passes to <code>archcore mcp</code>. You can still run{" "}
            <code>archcore update</code> yourself.
          </Trans>
        </p>
      </section>

      <section id="limits">
        <h2>
          <Trans>What we do not cover yet</Trans>
        </h2>
        <ul>
          <li>
            <Trans>
              The binaries have no Apple or Microsoft signature. Your system can
              warn about a file you download with a browser.
            </Trans>
          </li>
          <li>
            <Trans>
              The installer and the automatic update check the SHA-256 checksum,
              not the attestation. A checksum catches a damaged download. It
              does not catch a replaced release.
            </Trans>
          </li>
        </ul>
      </section>

      <section id="remove">
        <h2>
          <Trans>Remove Archcore</Trans>
        </h2>
        <p>
          <Trans>On macOS, Linux, or WSL:</Trans>
        </p>
        <pre>
          <code>{`archcore plugin remove
rm "$(command -v archcore)"
rm -rf "\${XDG_STATE_HOME:-$HOME/.local/state}/archcore"`}</code>
        </pre>
        <p>
          <Trans>
            Your documents in <code>.archcore/</code> stay. The entries that{" "}
            <code>archcore init</code> added to the agent settings in each
            project stay too. Delete them by hand.
          </Trans>
        </p>
      </section>

      <section id="report">
        <h2>
          <Trans>Report a vulnerability</Trans>
        </h2>
        <p>
          <Trans>
            Report it privately{" "}
            <a href={`${REPO}/security/advisories/new`}>on GitHub</a> or by
            email to{" "}
            <a href="mailto:archcore-ai@proton.me">archcore-ai@proton.me</a>.
            Please do not open a public issue. Fixes ship in the next release.
          </Trans>
        </p>
      </section>
    </GuidePageLayout>
  );
}
