# Auto-Publish And Version Bumping

This document describes the release system for `@caffeinebounce/*` packages.

## Overview

The release flow has three parts:

1. Changesets record package version intent.
2. GitHub Actions validates, versions, and publishes packages.
3. Optional consumer automation can create update PRs in consuming
   repositories.

## Standard Workflow

```mermaid
flowchart TD
  code["package change"] --> changeset["yarn changeset"]
  changeset --> pr["feature PR"]
  pr --> main["merge to main"]
  main --> version["Changesets version PR"]
  version --> publish["publish workflow"]
  publish --> registry["npm registry"]
  registry --> consumers["consumer repos update on their own"]
```

## Making A Package Change

```bash
# make code changes
yarn test
yarn changeset
git add .
git commit -m "feat(ui): add component variant"
```

Changesets ask for:

- affected packages
- semver bump (`patch`, `minor`, or `major`)
- changelog summary

Docs-only, test-only, changelog-only, and repository tooling changes that do
not alter published package contents can skip a changeset. Include a clear PR
body marker such as:

```text
Changelog: skip - docs-only update.
```

## Version PR

After a package-changing PR merges, Changesets opens a version PR that:

- updates package versions
- updates package changelogs
- removes consumed `.changeset/*.md` files

Maintainers review and merge this PR to publish.

## Publish Workflow

The publish workflow runs the local proof set and then publishes to GitHub
Packages:

```bash
yarn lint
yarn typecheck
yarn test
yarn build
yarn test:consumer-smoke
yarn size:ui
yarn validate:packages
yarn release
```

Packages remain scoped to GitHub Packages unless a separate publishing decision
changes that posture.

## Manual Release Commands

Manual release commands are mostly for maintainers handling edge cases:

```bash
yarn changeset status
yarn version-packages
yarn release
```

## Consumer Updates

Each consumer repository updates to new versions with its own tooling and
documents that tooling itself. The publish workflow does not notify consumers.

The workflow sent an `update-shared-packages` repository dispatch until
2026-12-04. No consumer had listened for it since 2026-01-08, so the step was
removed. A consumer that wants a push signal can add a listener, and this
repository can bring the step back with a token that reaches that consumer.

## Registry and publish auth

The `@caffeinebounce/*` packages are public on npm
(`https://registry.npmjs.org`). Installing them needs no token.

`publish.yml` publishes through npm trusted publishing. npm checks the job's
GitHub OIDC token against each package's trusted publisher, which names the
repository `caffeinebounce/shared-packages` and the workflow `publish.yml`.
npm then issues a short-lived publish token for that one run and adds
provenance to the release. The repository and the workflow hold no npm secret,
so there is no token to renew.

Each package needs its trusted publisher before CI can release it. A
maintainer signed in to npm adds it once per package, either in the package's
npm settings (Trusted Publisher, GitHub Actions) or from the command line:

```bash
npm trust github @caffeinebounce/<package> --repo caffeinebounce/shared-packages --file publish.yml --allow-publish --yes
npm trust list @caffeinebounce/<package>
```

Two npm rules shape when and how to add it:

- The trusted publisher must allow `npm publish`, because `changeset publish`
  runs `npm publish`. Without it, npm allows only `npm stage publish`.
- npm validates a new trusted publisher on its first publish and expires it if
  no publish uses it within two days. Add it when the package has a version
  ready to release, then merge the version PR. An expired one must be deleted
  and created again. npm asks for the maintainer's second factor on each add.

npm accepts a trusted publisher only for a package that already exists. A new
package therefore publishes its first version by hand (`yarn release` while
signed in to npm) and gets its trusted publisher afterwards.

Renaming `publish.yml` breaks every package's trusted publisher. Update each
one with `npm trust` in the same change.

## Troubleshooting

If no version PR appears, run:

```bash
yarn changeset status
```

If publishing fails, verify:

- package names and versions are correct
- `dist` exists after `yarn build`
- package manifests include the expected `files` allowlist
- the package's trusted publisher names `caffeinebounce/shared-packages` and
  `publish.yml` (`npm trust list @caffeinebounce/<package>`)
- the job still has the `id-token: write` permission
- `yarn validate:packages` passes locally

If a consumer update PR is not created, inspect that consumer repository's
workflow runs and secrets. Keep consumer-specific logs and runbooks in the
consumer repository.
