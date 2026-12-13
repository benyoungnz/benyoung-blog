import handler, { createScheduledHandler, PluginBridge } from "@emdash-cms/cloudflare/worker";

export { PluginBridge };

const MEDIA_PREFIX = "/_emdash/api/media/file/";

/**
 * If /_image can't resize (for example the account's free Cloudflare Images transformations
 * are used up for the month, error 9422), send the browser to the original media file instead
 * of a broken image. Only this site's own media URLs are followed, so it can't be used as an
 * open redirect. The redirect is cached briefly, so resizing resumes once the quota resets.
 */
async function imageFallback(request: Request, response: Response): Promise<Response> {
	if (response.status < 500) return response;
	const url = new URL(request.url);
	const href = url.searchParams.get("href");
	if (!href) return response;
	let target: URL;
	try {
		target = new URL(href, url.origin);
	} catch {
		return response;
	}
	if (target.origin !== url.origin || !target.pathname.startsWith(MEDIA_PREFIX)) return response;
	return new Response(null, {
		status: 302,
		headers: { Location: target.pathname, "Cache-Control": "public, max-age=3600", "X-Image-Fallback": "original" },
	});
}

export default {
	...handler,
	async fetch(request, env, ctx) {
		const response = await handler.fetch!(request, env, ctx);
		if (new URL(request.url).pathname === "/_image") return imageFallback(request, response);
		return response;
	},
	scheduled: createScheduledHandler(),
} satisfies ExportedHandler;
