// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    // Old WordPress addresses that no longer have a page of their own
    redirects: {
        '/2025/01/27/2025-tax-update': '/resources/2025-tax-updates/',
        '/category/tax': '/resources/',
        '/author/user': '/about/',
        '/gutenverse-form/contact-form': '/contact/',
        '/profile': '/about/profile/',
        '/services/personal-tax': '/services/personal-taxes/',
        '/services/business-tax': '/services/business-taxes/',
        '/sample-page': '/',
    },
});
