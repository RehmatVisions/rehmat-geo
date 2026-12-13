export const dynamic = "force-static";

const SITE_URL="https://ads.vezelai.online";
const staticRoutes=["","/about","/services","/chatgpt-ads","/business-hub","/insights","/portfolio","/case-studies","/contact"];
export default function sitemap(){return staticRoutes.map(route=>({url:SITE_URL+route}));}