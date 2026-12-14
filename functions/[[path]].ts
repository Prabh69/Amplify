import type { ServerBuild } from '@remix-run/cloudflare';

import { createPagesFunctionHandler } from '@remix-run/cloudflare-pages';

let handler: ReturnType<typeof createPagesFunctionHandler> | null = null;

let serverBuild: ServerBuild | null = null;

export const onRequest: PagesFunction = async (context) => {

  if (!handler) {

    // @ts-ignore

    serverBuild = (await import('../build/server')) as unknown as ServerBuild;

    handler = createPagesFunctionHandler({

      build: serverBuild,

    });

  }

  const response = await handler(context);

  const updatedResponse = new Response(response.body, response);

  updatedResponse.headers.set(

    'Cross-Origin-Embedder-Policy',

    'credentialless'

  );

  updatedResponse.headers.set(

    'Cross-Origin-Opener-Policy',

    'same-origin'

  );

  return updatedResponse;

};
