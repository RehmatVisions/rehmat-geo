import {redirect} from "next/navigation";
export const metadata={title:"Services | Rehmat Ads",description:"Explore ChatGPT Ads, Business Hub and Business Agent services.",alternates:{canonical:"/services"}};
export default function LegacyAudit(){redirect("/services");}