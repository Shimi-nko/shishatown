import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { priceListEnabled } from "./src/lib/price-list";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
	output: "standalone",
	reactStrictMode: true,
	poweredByHeader: false,
	images: {
		remotePatterns: [new URL("https://admin.shishatown.sk/storage/**")],
	},
	async rewrites() {
		return [
			{ source: "/apple-touch-icon.png", destination: "/assets/favicon.png" },
			{
				source: "/apple-touch-icon-precomposed.png",
				destination: "/assets/favicon.png",
			},
		];
	},
	async redirects() {
		return [
			{
				source: "/:path*",
				has: [{ type: "host", value: "shishatown.sk" }],
				destination: "https://www.shishatown.sk/:path*",
				permanent: true,
			},
			...(priceListEnabled
				? [{ source: "/cennik", destination: "/menu", permanent: true }]
				: []),
		];
	},
	allowedDevOrigins: ["192.168.102.91", "192.168.8.4", "192.168.102.171"],
	experimental: {
		globalNotFound: true,
		optimizePackageImports: ["lucide-react", "@base-ui/react"],
	},
};

export default withNextIntl(nextConfig);
