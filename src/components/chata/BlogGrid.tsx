"use client"

import React from "react";
import Link from "next/link";
import { blogArticlesData } from "@/data/blogData";
import { BlogPost } from "@/types/chata";
import { Calendar, Clock, ArrowRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface BlogGridProps {
  onOpenInquiry?: () => void;
  limit?: number;
  articles?: BlogPost[] | any[];
}

export const BlogGrid: React.FC<BlogGridProps> = ({ onOpenInquiry, limit, articles: propArticles }) => {
  const sourceArticles = propArticles || blogArticlesData;
  const articles = limit ? sourceArticles.slice(0, limit) : sourceArticles;

  return (
    <section className="w-full py-16 bg-muted/20 border-t border-border/50" id="blog-sekcia">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <Badge variant="outline" className="px-3 py-1 mb-3 text-xs uppercase bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30">
            Tipy na pobyt a zážitky
          </Badge>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Blog Chaty Skalnička
          </h2>
          <p className="mt-3 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Inšpirujte sa našimi článkami o najkrajších túrach v Roháčoch, rodinných lyžovačkách a tajomstvách oravskej prírody.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card shadow-sm hover:shadow-lg transition-all overflow-hidden group"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    src={article.coverImage || article.heroImage}
                    alt={article.altText || article.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-amber-600 text-white text-xs font-bold uppercase shadow-md">
                      {article.category}
                    </Badge>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-amber-600" />
                      {article.publishedAt}
                    </span>
                    <span className="flex items-center gap-1.5 font-medium">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      {article.readingTimeMinutes || Math.max(3, Math.ceil((article.content?.join(" ").length || 1500) / 800))} min. čítania
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground leading-snug group-hover:text-amber-600 transition-colors">
                    <Link href={`/blog/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-muted-foreground mt-3 line-clamp-3 leading-relaxed">
                    {article.summary || article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-border/60">
                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-amber-600 hover:text-amber-700 group-hover:translate-x-1 transition-all"
                >
                  Čítať celý článok
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-xs text-muted-foreground">{article.author || "Chata Skalnička"}</span>
              </div>
            </article>
          ))}
        </div>

        {/* CTA Banner inside Blog section */}
        <div className="mt-16 p-8 md:p-12 rounded-3xl bg-gradient-to-r from-amber-600/15 via-amber-600/10 to-background border border-amber-600/30 text-center relative overflow-hidden shadow-sm">
          <div className="max-w-3xl mx-auto relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-600 text-white text-xs font-bold uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Naplánujte si pobyt na Orave
            </div>
            <h3 className="text-2xl md:text-4xl font-extrabold text-foreground">
              Zaujali vás naše tipy na výlety a aktivity?
            </h3>
            <p className="text-base text-muted-foreground leading-relaxed max-w-xl mx-auto">
              Chata Skalnička v Studenej doline pri Nižnej je ideálnym zázemím pre rodiny aj skupiny priateľov s kapacitou až pre 9 osôb.
            </p>
            <div className="pt-2">
              {onOpenInquiry ? (
                <Button
                  onClick={onOpenInquiry}
                  size="lg"
                  className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 py-6 text-base shadow-lg"
                >
                  Overiť voľné termíny a dopyt
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              ) : (
                <Link href="/#dopyt">
                  <Button
                    size="lg"
                    className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 py-6 text-base shadow-lg"
                  >
                    Overiť voľné termíny a dopyt
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogGrid;
