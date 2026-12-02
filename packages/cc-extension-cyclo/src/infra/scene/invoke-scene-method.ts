import { request } from '@volixworks/editor-sdk/messaging';
import { selfPackageName } from '../../self-info.js';

type SceneMethods = typeof import('../../contributions/scene/contribution.js').methods;

export async function invokeSelfSceneMethod<TMethod extends keyof SceneMethods>(
  method: TMethod,
  ...args: Parameters<SceneMethods[TMethod]>
): Promise<Awaited<ReturnType<SceneMethods[TMethod]>>> {
  return await request<Awaited<ReturnType<SceneMethods[TMethod]>>>('volix.scene', 'execute-scene-script', {
    name: selfPackageName,
    method,
    args,
  });
}
