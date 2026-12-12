import { bindings, defineConfig } from 'cf/config';
import * as entrypoint from '@astrojs/cloudflare/entrypoints/server' with { type: 'cf-worker' };

export default defineConfig({
	worker: {
		name: "voxel-north",
		compatibilityDate: "2026-12-08",
		compatibilityFlags: ['global_fetch_strictly_public'],
		entrypoint,
		env: {
			ASSETS: bindings.assets(),
			EMAIL: bindings.sendEmail(),
			ENQUIRY_LIMIT: bindings.rateLimit({
				namespace: '1001',
				simple: { limit: 5, period: 60 },
			}),
		},
		observability: {
			enabled: true,
		},
	},
});
