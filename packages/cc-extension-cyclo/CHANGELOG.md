# cc-extension-cyclo

## 0.0.114

### Patch Changes

- Declare contributions in the extension entry without a Creator registration hook.

## 0.0.113

### Patch Changes

- Declare resolved Asset DB and Scene script URLs and use native ES modules for the extension entry points.

## 0.0.112

### Patch Changes

- Use the queryAssetInfo and refreshAsset exports from editor SDK 0.0.13 when saving scene assets.

## 0.0.111

### Patch Changes

- Use the full Asset DB and scene contribution point IDs with editor SDK 0.0.12. Remove the retired physics settings asset inspector.

## 0.0.110

### Patch Changes

- Use the Logger API from version 0.0.11 of the Volix editor SDK.

## 0.0.109

### Patch Changes

- Register the physics settings renderer through the static `volix.inspector` contribution with an absolute script path.

## 0.0.108

### Patch Changes

- Move Cyclo extension metadata to `volix.extension.json` and keep its version in sync with the package during Changesets releases.

## 0.0.107

### Patch Changes

- b3d0219: Declare the editor extension entry in `vortex.main` so the editor can activate it without a package entry point.

## 0.0.106

### Patch Changes

- Updated dependencies [906da23]
  - @cyclonium/cc-extension-utils@0.0.104

## 0.0.101

### Patch Changes

- Updated dependencies [3e1008f]
  - @cyclonium/cc-extension-utils@0.0.103
