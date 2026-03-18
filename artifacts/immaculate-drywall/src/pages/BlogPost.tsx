import { Suspense } from "react";
import { useParams, Link } from "wouter";
import { Helmet } from "react-helmet-async";
import { Calendar, ArrowLeft, User, AlertCircle } from "lucide-react";
import { SeoHead } from "@/components/SeoHead";
import { getBlogPost } from "@/data/blogPosts";

function ArticleSchema({
  title,
  description,
  url,
  publishDate,
  updatedDate,
  author,
  image,
}: {
  title: string;
  description: string;
  url: string;
  publishDate: string;
  updatedDate?: string;
  author: string;
  image?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    datePublished: publishDate,
    ...(updatedDate && { dateModified: updatedDate }),
    ...(image && { image }),
    author: {
      "@type": "Person",
      name: author,
    },
    publisher: {
      "@type": "Organization",
      name: "Immaculate Drywall Repair",
      url: "https://immaculatedrywallrepair.com",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function BreadcrumbSchema({ title, url }: { title: string; url: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://immaculatedrywallrepair.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://immaculatedrywallrepair.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: url,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = getBlogPost(slug || "");

  if (!post) {
    return (
      <>
        <Helmet>
          <meta name="robots" content="noindex,follow" />
          <title>Article Not Found | Immaculate Drywall Repair</title>
        </Helmet>
        <div className="min-h-[60vh] flex items-center justify-center bg-gray-50">
          <div className="w-full max-w-md mx-4 bg-white rounded-2xl border border-border p-8 text-center">
            <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-4" />
            <h1 className="font-display text-2xl font-bold text-primary mb-3">Article Not Found</h1>
            <p className="text-muted-foreground mb-6">
              The article you're looking for doesn't exist or may have been moved.
            </p>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Link>
          </div>
        </div>
      </>
    );
  }

  const formattedDate = new Date(post.publishDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const { Content } = post;

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title={post.metaTitle}
        description={post.metaDescription}
        canonical={post.canonical}
        ogType="article"
        image={post.ogImage}
      />

      <Helmet>
        <meta property="article:published_time" content={post.publishDate} />
        {post.updatedDate && (
          <meta property="article:modified_time" content={post.updatedDate} />
        )}
      </Helmet>

      <ArticleSchema
        title={post.title}
        description={post.metaDescription}
        url={post.canonical}
        publishDate={post.publishDate}
        updatedDate={post.updatedDate}
        author={post.author}
        image={post.ogImage}
      />
      <BreadcrumbSchema title={post.title} url={post.canonical} />

      <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> All Articles
          </Link>
          <p className="text-[hsl(214,76%,72%)] font-bold uppercase tracking-widest text-xs mb-3">
            Homeowner Guide
          </p>
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 tracking-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-white/70 text-sm">
            <span className="flex items-center gap-2">
              <User className="w-4 h-4" />
              {post.author}
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <time dateTime={post.publishDate}>{formattedDate}</time>
            </span>
          </div>
        </div>
      </div>

      <article className="py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
          <Suspense
            fallback={
              <div className="flex justify-center py-20">
                <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
              </div>
            }
          >
            <Content />
          </Suspense>
        </div>
      </article>
    </div>
  );
}
