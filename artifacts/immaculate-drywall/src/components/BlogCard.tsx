import { Link } from "wouter";
import { ArrowRight, Calendar } from "lucide-react";
import type { BlogPost } from "@/data/blogPosts";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  const formattedDate = new Date(post.publishDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="bg-white rounded-2xl border border-border overflow-hidden hover:border-accent/30 hover:shadow-lg transition-all duration-300 group">
      <div className="p-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Calendar className="w-4 h-4" />
          <time dateTime={post.publishDate}>{formattedDate}</time>
        </div>
        <h2 className="font-display text-xl md:text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">{post.excerpt}</p>
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors"
        >
          Read Article <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}
