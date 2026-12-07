declare global {
  namespace Editor {
    namespace Project {
      export const path: string;
    }
  }
}

export import globalEditor = globalThis.Editor;
