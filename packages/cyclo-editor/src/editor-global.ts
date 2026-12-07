declare global {
  namespace Editor {
    namespace Project {
      export const path: string;
    }

    namespace Selection {
      export function getSelected(type: string): string[];
    }
  }
}

export import globalEditor = globalThis.Editor;
