import { HomeSections } from "../../components/PageTemplates";
import { getHomepage, getSiteSettings } from "../../lib/cms/client";
import { buildMetadata } from "../../lib/seo/metadata";

export async function generateMetadata() {
  const [settings, homepage] = await Promise.all([getSiteSettings(), getHomepage()]);

  return buildMetadata({
    title: homepage.hero.title,
    seo: homepage.seo,
    pathname: "/",
    settings,
    descriptionFallback: homepage.hero.description,
  });
}

export default async function HomePage() {
  const homepage = await getHomepage();

  return <HomeSections homepage={homepage} />;
}
