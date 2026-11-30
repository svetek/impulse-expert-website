import type { APIRoute } from 'astro';
import { siteConfig } from '../domains/site/config/site.config';
import {
    getServicePath,
    serviceIds,
} from '../features/service-offerings/config/service-route.config';

export const GET: APIRoute = ({ site }) => {
    const base = site ?? new URL(siteConfig.fallbackUrl);
    const paths = [
        '/',
        ...serviceIds.map((serviceId) => getServicePath('en', serviceId)),
    ];
    const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${new URL(path, base).href}</loc></url>`).join('\n')}
</urlset>`;
    return new Response(body, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    });
};
