# Publicar um app feito com IA em domínio próprio

Três apps de exemplo, já no ar, que mostram como levar um projeto com a stack do Lovable do GitHub para a Cloudflare ou a Vercel. Use a pasta que se parece com o seu projeto e compare a configuração.

**Isto não é um export real do Lovable.** Os apps foram criados do zero com a mesma família de stack: Vite + React (SPA) e TanStack Start (SSR). O passo Lovable → GitHub **não foi reproduzido** aqui; ele segue a [documentação oficial do Lovable (Git sync)](https://docs.lovable.dev/integrations/github).

| Seu projeto | Pasta | Veja no ar |
| --- | --- | --- |
| Vite + React, sem servidor (SPA) | [`spa/`](spa) | [Cloudflare Pages](https://demo-spa-cf.pedrosatin.com) e [Vercel](https://demo-spa-vercel.pedrosatin.com) |
| TanStack Start na Cloudflare | [`ssr-cloudflare/`](ssr-cloudflare) | [Cloudflare Workers](https://demo-ssr-cf.pedrosatin.com) |
| TanStack Start na Vercel | [`ssr-vercel/`](ssr-vercel) | [Vercel](https://demo-ssr-vercel.pedrosatin.com) |

O domínio precisa ser registrado e renovado à parte. O plano Hobby da Vercel é para [uso pessoal não comercial](https://vercel.com/docs/limits/fair-use-guidelines#commercial-usage).

<details>
<summary>O que cada exemplo configura, e o erro 404 ao recarregar a página</summary>

| Pasta | Stack | O que demonstra |
| --- | --- | --- |
| `spa/` | Vite + React + React Router | SPA estática. No Pages, sem `404.html` na raiz, o fallback SPA é automático; o exemplo também declara `public/_redirects`. Na Vercel, `vercel.json` configura o rewrite para abrir `/sobre` no reload. |
| `ssr-cloudflare/` | TanStack Start + `@cloudflare/vite-plugin` | SSR em **Cloudflare Workers** (não é Pages só estático). |
| `ssr-vercel/` | TanStack Start + Nitro (`preset: "vercel"`) | SSR na Vercel com Nitro. O exemplo já inclui o preset da Vercel; não foi ensaiado um deploy com preset Cloudflare que falhasse antes. Um 404 também pode ter outras causas, como pasta raiz ou saída incorreta. |

</details>

<details>
<summary>Gerar o build no seu computador</summary>

```bash
# SPA
cd spa && npm install && npm run build

# SSR Cloudflare Workers
cd ssr-cloudflare && npm install && npm run build

# SSR Vercel (Nitro)
cd ssr-vercel && npm install && npm run build
```

</details>

<details>
<summary>Documentação oficial do Lovable, da Cloudflare, do TanStack e da Vercel</summary>

- Lovable Git sync: https://docs.lovable.dev/integrations/github
- Lovable deploy externo: https://docs.lovable.dev/tips-tricks/external-deployment-hosting
- Lovable domínio próprio (plano pago): https://docs.lovable.dev/features/custom-domain
- Cloudflare Pages (React): https://developers.cloudflare.com/pages/framework-guides/deploy-a-react-site/
- Cloudflare Pages SPA rendering: https://developers.cloudflare.com/pages/configuration/serving-pages/#single-page-application-spa-rendering
- TanStack Start hosting: https://tanstack.com/start/latest/docs/framework/react/guide/hosting
- Nitro Vercel: https://nitro.build/deploy/providers/vercel
- Vercel rewrites: https://vercel.com/docs/project-configuration#rewrites

</details>

Criado por [@pedrosatin](https://github.com/pedrosatin).
