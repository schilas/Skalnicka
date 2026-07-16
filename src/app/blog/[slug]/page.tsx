import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { 
  Calendar, 
  ArrowLeft, 
  Share2, 
  Bookmark, 
  Tag, 
  ArrowRight,
  User,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { InquiryForm } from "@/components/chata/InquiryForm";
import { blogArticlesData } from "@/data/blogData";

export async function generateStaticParams() {
  return blogArticlesData.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticlesData.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: "Článok nenájdený | Chata Skalnička",
    };
  }

  return {
    title: `${article.seoTitle || article.title} | Chata Skalnička`,
    description: article.seoDescription || article.excerpt,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.heroImage, alt: article.altText }],
      type: "article",
      publishedTime: article.publishedAt,
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = blogArticlesData.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const otherArticles = blogArticlesData
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* Header breadcrumb & info */}
      <section className="bg-muted/30 pt-24 pb-12 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Späť na zoznam článkov
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <Badge className="bg-amber-600 text-white hover:bg-amber-600 border-0 font-bold px-3 py-1 text-xs">
              {article.category}
            </Badge>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
              <Calendar className="w-3.5 h-3.5 text-amber-600" />
              {new Date(article.publishedAt).toLocaleDateString("sk-SK", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-foreground leading-tight">
            {article.title}
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-muted-foreground leading-relaxed">
            {article.excerpt}
          </p>
        </div>
      </section>

      {/* Hero Image */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl -mt-6">
        <div className="rounded-3xl overflow-hidden shadow-2xl border border-border bg-card">
          <img
            src={article.heroImage}
            alt={article.altText}
            className="w-full h-72 sm:h-96 md:h-[450px] object-cover"
          />
          <div className="p-3 bg-muted/50 text-center border-t border-border/60">
            <span className="text-xs text-muted-foreground font-medium italic">
              {article.altText}
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <article className="prose prose-amber dark:prose-invert max-w-none space-y-6">
            {article.content.map((paragraph, index) => {
              if (paragraph.startsWith("### ")) {
                return (
                  <h3
                    key={index}
                    className="text-2xl font-extrabold text-foreground mt-10 mb-4 pt-4 border-t border-border/60"
                  >
                    {paragraph.replace("### ", "")}
                  </h3>
                );
              } else if (paragraph.startsWith("## ")) {
                return (
                  <h2
                    key={index}
                    className="text-3xl font-black text-foreground mt-12 mb-5 pt-6 border-t border-border/60"
                  >
                    {paragraph.replace("## ", "")}
                  </h2>
                );
              }
              return (
                <p
                  key={index}
                  className="text-base sm:text-lg text-muted-foreground leading-relaxed"
                >
                  {paragraph}
                </p>
              );
            })}
          </article>

          {/* Share & Tag footer */}
          <div className="mt-12 pt-6 border-t border-border/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Tag className="w-4 h-4 text-amber-600" />
              <span>Kategória: <strong className="text-foreground">{article.category}</strong></span>
            </div>
            <Link href="#dopyt">
              <Button size="sm" className="bg-amber-600 hover:bg-amber-700 text-white font-bold gap-1.5">
                Overiť voľný termín pre tento výlet
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Ďalšie články */}
      {otherArticles.length > 0 && (
        <section className="py-16 bg-muted/20 border-t border-border/60">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
            <h3 className="text-2xl font-extrabold text-foreground mb-8 text-center sm:text-left">
              Mohlo by Vás tiež zaujímať
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {otherArticles.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="group rounded-2xl bg-card border border-border overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={item.heroImage}
                      alt={item.altText}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <Badge className="absolute top-3 left-3 bg-amber-600 text-white font-bold text-xs">
                      {item.category}
                    </Badge>
                  </div>
                  <div className="p-6">
                    <h4 className="font-extrabold text-lg text-foreground group-hover:text-amber-600 transition-colors line-clamp-2">
                      {item.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                      {item.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Dopytová sekcia v závere podľa BLOG-005 z PRD */}
      <section id="dopyt" className="py-20 sm:py-28 bg-background border-t border-border/60 scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-12">
            <Badge variant="outline" className="px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
              Ubytovanie v Studenej doline
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Zaujal Vás článok? Poďte na Oravu naživo
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Pošlite nám nezáväzný dopyt pre Vašu rodinu a my Vám pripravíme pobyt pri krbe v Chate Skalnička.
            </p>
          </div>

          <InquiryForm />
        </div>
      </section>
    </div>
  );
}
