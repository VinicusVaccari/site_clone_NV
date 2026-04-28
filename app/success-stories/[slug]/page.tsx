import { caseSlugs } from "@/lib/data";
import CaseClient from "./CaseClient";

export function generateStaticParams() {
  return caseSlugs.map((slug) => ({ slug }));
}

export default function CasePage({ params }: { params: { slug: string } }) {
  return <CaseClient slug={params.slug} />;
}
