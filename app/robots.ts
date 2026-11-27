import type { MetadataRoute } from "next";
import { isIndexable, siteUrl } from "@/lib/metadata";

export default function robots(): MetadataRoute.Robots {
	return isIndexable
		? {
				rules: { userAgent: "*", allow: "/" },
				sitemap: new URL("/sitemap.xml", siteUrl).href,
			}
		: { rules: { userAgent: "*", disallow: "/" } };
}
