import { SeoLandingPage } from "@/components/SeoLandingPage";
import {
  getSeoLandingMetadata,
  getSeoLandingPage,
} from "@/lib/seoLandingPages";

const slug = "private-party-bartenders-nairobi";
export const metadata = getSeoLandingMetadata(slug);

export default function Page() {
  return <SeoLandingPage page={getSeoLandingPage(slug)} />;
}
