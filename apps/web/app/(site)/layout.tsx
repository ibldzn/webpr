import { getAnnouncementBar, getFooter, getNavigation, getSiteSettings } from "../../lib/cms/client";
import { buildOrganizationSchema } from "../../lib/seo/schema";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";

export default async function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [settings, navigation, footer, announcement] = await Promise.all([
    getSiteSettings(),
    getNavigation(),
    getFooter(),
    getAnnouncementBar(),
  ]);

  return (
    <>
      <SiteHeader announcement={announcement} navigation={navigation} settings={settings} />
      <main className="container-shell section-gap">{children}</main>
      <SiteFooter footer={footer} settings={settings} />
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildOrganizationSchema(settings)).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
    </>
  );
}
