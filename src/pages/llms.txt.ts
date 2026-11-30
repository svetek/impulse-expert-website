import type { APIRoute } from 'astro';
import { content } from '../domains/localization/data/content';
import { siteConfig } from '../domains/site/config/site.config';
import {
    getServicePath,
    serviceIds,
} from '../features/service-offerings/config/service-route.config';

export const GET: APIRoute = ({ site }) => {
    const base = site ?? new URL(siteConfig.fallbackUrl);
    const english = content.en;
    const services = serviceIds
        .map((serviceId) => {
            const service = english.services.items.find(
                ({ id }) => id === serviceId,
            );

            if (!service) return '';

            return `- [${service.title}](${new URL(getServicePath('en', serviceId), base).href}): ${service.text}`;
        })
        .filter(Boolean)
        .join('\n');

    const body = `# Impulse Expert\n\n> Cloud, Kubernetes, Web3, compliance-ready and AI infrastructure services.\n\n- [${english.siteName}](${new URL('/', base).href}): ${english.seo.description}\n${services}\n`;

    return new Response(body, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
};
