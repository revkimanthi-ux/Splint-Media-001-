import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: string;
  ogImage?: string;
  schema?: Record<string, any> | Array<Record<string, any>>;
}

export default function SEOHead({
  title,
  description,
  canonicalPath,
  keywords,
  ogImage = "/src/assets/images/splint_studio_console_1795982222700.jpg",
  schema,
}: SEOHeadProps) {
  useEffect(() => {
    document.title = title;

    const setMetaTag = (
      selector: string,
      attrName: string,
      attrVal: string,
      content: string
    ) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const setLinkTag = (rel: string, href: string) => {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
      }
      el.setAttribute("href", href);
    };

    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const fullCanonicalUrl = `${origin}${canonicalPath.startsWith("/") ? canonicalPath : "/" + canonicalPath}`;
    const fullOgImage = ogImage.startsWith("http")
      ? ogImage
      : `${origin}${ogImage.startsWith("/") ? ogImage : "/" + ogImage}`;

    setMetaTag('meta[name="description"]', "name", "description", description);

    const defaultKeywords =
      "SPLINT MEDIA, Music Recording Studio, Music Production, Computer Solutions, IT Support, Sound System Hire, Pro Audio Equipment Sales, Live Multitrack Recording, Video Production, Event Management";
    const finalKeywords = keywords ? `${keywords}, ${defaultKeywords}` : defaultKeywords;
    setMetaTag('meta[name="keywords"]', "name", "keywords", finalKeywords);

    if (origin) {
      setLinkTag("canonical", fullCanonicalUrl);
      setMetaTag('meta[property="og:url"]', "property", "og:url", fullCanonicalUrl);
    }

    setMetaTag('meta[property="og:title"]', "property", "og:title", title);
    setMetaTag('meta[property="og:description"]', "property", "og:description", description);
    setMetaTag('meta[property="og:image"]', "property", "og:image", fullOgImage);
    setMetaTag('meta[property="og:type"]', "property", "og:type", "website");
    setMetaTag('meta[property="og:site_name"]', "property", "og:site_name", "SPLINT MEDIA");

    setMetaTag('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMetaTag('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMetaTag('meta[name="twitter:image"]', "name", "twitter:image", fullOgImage);

    const schemaScriptId = "dynamic-seo-schema-script";
    let scriptEl = document.getElementById(schemaScriptId) as HTMLScriptElement | null;
    if (schema) {
      if (!scriptEl) {
        scriptEl = document.createElement("script");
        scriptEl.id = schemaScriptId;
        scriptEl.type = "application/ld+json";
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(schema, null, 2);
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [title, description, canonicalPath, keywords, ogImage, schema]);

  return null;
}
