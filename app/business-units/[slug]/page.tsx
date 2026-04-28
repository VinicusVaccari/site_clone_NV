import { solutionSlugs } from "@/lib/data";
import SolutionClient from "./SolutionClient";

export function generateStaticParams() {
  return solutionSlugs.map((slug) => ({ slug }));
}

export default function SolutionPage({ params }: { params: { slug: string } }) {
  return <SolutionClient slug={params.slug} />;
}
