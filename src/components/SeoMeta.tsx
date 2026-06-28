import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { canonicalUrl, getSeoRoute, SOCIAL_IMAGE_URL } from "@/data/seoRoutes";

export function SeoMeta() {
  const { pathname } = useLocation();
  const route = getSeoRoute(pathname);
  const url = canonicalUrl(route.path);

  return (
    <Helmet>
      <title>{route.title}</title>
      <meta name="description" content={route.description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={route.title} />
      <meta property="og:description" content={route.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={SOCIAL_IMAGE_URL} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:alt" content="Hixma Studio websites and products for businesses" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={route.title} />
      <meta name="twitter:description" content={route.description} />
      <meta name="twitter:image" content={SOCIAL_IMAGE_URL} />
      <meta name="twitter:image:alt" content="Hixma Studio websites and products for businesses" />
    </Helmet>
  );
}
