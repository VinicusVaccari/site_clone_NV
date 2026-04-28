import { blogPostsMeta } from "@/lib/data";
import BlogPostClient from "./BlogPostClient";

export function generateStaticParams() {
  return blogPostsMeta.map((p) => ({ slug: p.slug }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return <BlogPostClient slug={params.slug} />;
}
