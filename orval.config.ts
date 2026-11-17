import { defineConfig } from "orval";

export default defineConfig({
	shishatown: {
		input: "./openapi.json",
		output: {
			target: "./src/client/client.ts",
			mode:'split',
			client: "fetch",
			formatter: "biome",
			baseUrl: { getBaseUrlFromSpecification: true },
		},
	},
});
