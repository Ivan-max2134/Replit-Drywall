import { SeoHead } from "@/components/SeoHead";
import { PageHero } from "@/components/PageHero";
import { BlogCard } from "@/components/BlogCard";
import { blogPosts } from "@/data/blogPosts";

export default function Blog() {
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Drywall Repair Articles & Guides | Immaculate Drywall Repair"
        description="Expert drywall repair guides, cost breakdowns, and homeowner tips from Immaculate Drywall Repair. Serving Utah County and Salt Lake County."
        canonical="https://immaculatedrywallrepair.com/blog"
      />

      <PageHero
        eyebrow="Blog"
        title="Drywall Repair Articles & Guides"
        description="Expert advice, cost breakdowns, and homeowner tips for drywall repair in Utah."
      />

      <section className="py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
