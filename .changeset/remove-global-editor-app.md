---
"@cyclonium/cc-extension-utils": patch
"@cyclonium/editor": major
---

Remove the retired editor-module loader and Vite plugin. Engine imports are externalized and loaded through the host module resolver.

Remove the obsolete Editor.Project ambient namespace and unused Editor_legacy export.
