# Cyclonium

## Public packages and the Vortex extension

The GitHub workflows build and publish the public npm workspace packages. Their dependency installation and builds exclude the private `cc-extension-cyclo` package, whose runtime SDK is distributed through the internal registry. The pull request workflow still lints all changed source files and verifies the published workspace dependency ranges.

Use `node --run version-packages` to apply changesets locally. This is the same script the release workflow runs. After Changesets updates package versions, it copies the `cc-extension-cyclo` version into `volix.extension.json` using only local files. The pull request checks verify this step without installing the private SDK.

The private extension is validated and published in an environment configured to consume `@volixworks/editor-sdk` from `http://npm.bluesquall.local/` and publish extensions to `http://exm.bluesquall.local/`. Registry credentials belong in the local npm configuration. They are not stored in this repository.

For extension changes, install the complete workspace, build it, run the dependency-range and source checks, then inspect the production deployment before publishing:

```sh
pnpm install --frozen-lockfile
node --run build
node --run test:package-ranges
pnpm exec eslint --max-warnings=0 packages/cc-extension-cyclo/src
pnpm exec exm publish cc-extension-cyclo --dry-run
```

`node --run publish:extension-cyclo` builds the extension and its workspace dependencies before publishing the EXM artifact. This internal validation is separate from the public GitHub build; a successful public check does not establish that the private SDK or extension works in Vortex.
