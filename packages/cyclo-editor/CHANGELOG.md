# @cyclonium/editor

## 2.0.0

### Major Changes

- 906da23: Remove the retired editor-module loader and Vite plugin. Engine imports are externalized and loaded through the host module resolver.

  Remove the obsolete Editor.Project ambient namespace and unused Editor_legacy export.

## 1.0.4

### Patch Changes

- 7fb0aac: Read component editor node selections synchronously from the host's `vortex:editor/selection` binding instead of the retired `Editor.Selection` global.

## 1.0.3

### Patch Changes

- 3e1008f: Publish internal workspace dependencies and peers with caret ranges instead of exact versions. Preserve local workspace linking and each dependency's current minimum compatible version.
- Updated dependencies [3e1008f]
  - @cyclonium/core@1.0.3
  - @cyclonium/handles@1.0.3

## 1.0.2

### Patch Changes

- 8d3cd9f: Provide the typed `CCObject.objectFlags` polyfill through `@cyclonium/core/cc-polyfills/object-flag` and automatically load it from framework and editor. Editor object flags now update the engine without requiring a project-owned polyfill.
- Updated dependencies [8d3cd9f]
  - @cyclonium/core@1.0.2
  - @cyclonium/handles@1.0.2

## 1.0.1

### Patch Changes

- Updated dependencies [486645f]
  - @cyclonium/core@1.0.1
  - @cyclonium/handles@1.0.1

## 1.0.0

### Patch Changes

- Updated dependencies [84ebc9a]
  - @cyclonium/core@1.0.0
  - @cyclonium/handles@1.0.0

## 0.0.105

### Patch Changes

- Updated dependencies [4f36762]
  - @cyclonium/core@0.0.105
  - @cyclonium/handles@0.0.105

## 0.0.104

### Patch Changes

- @cyclonium/core@0.0.104
- @cyclonium/handles@0.0.104

## 0.0.103

### Patch Changes

- @cyclonium/core@0.0.103
- @cyclonium/handles@0.0.103

## 0.0.102

### Patch Changes

- 1f0c093: Bump Cyclonium packages to 0.0.102.
- Updated dependencies [1f0c093]
  - @cyclonium/core@0.0.102
  - @cyclonium/handles@0.0.102

## 0.0.101

### Patch Changes

- cb7f174: Bump Cyclonium packages to 0.0.101.
- Updated dependencies [cb7f174]
  - @cyclonium/core@0.0.101
  - @cyclonium/handles@0.0.101
