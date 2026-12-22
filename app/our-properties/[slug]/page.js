
import {
  PageContainer
} from "./styles.module.css";

import { notFound } from "next/navigation";

import Contents from "./components/contents";
import { getPropertyListing } from "@/shared-components/helpers";

// Static export: pre-render one HTML file per property at build time.
// Unknown slugs are not generated and fall through to 404.html.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPropertyListing().map((property) => ({ slug: property.slug }));
}

export default function OurPropertiesById({ params }) {
  const exists = getPropertyListing().some(
    (property) => property.slug === params.slug
  );
  if (!exists) notFound();

  return (
    <div className={`${PageContainer}`}>
      <Contents params={params}/>
    </div>
  );
}
