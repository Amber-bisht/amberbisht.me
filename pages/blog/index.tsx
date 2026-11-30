import { GetStaticProps } from 'next';
import Layout from '@/components/Layout';
import { getSortedPostsData, BlogPost } from '@/utils/blog';
import Link from 'next/link';
import { Calendar, Clock, ArrowUpRight, Volume2 } from 'lucide-react';
import { format, parseISO } from 'date-fns';

interface BlogIndexProps {
  allPostsData: BlogPost[];
}

export default function BlogIndex({ allPostsData }: BlogIndexProps) {
  return (
    <Layout title="Engineering & Security Notes | Amber Bisht">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-none mb-3">
              Blogs
            </h1>
            <p className="text-zinc-400 text-sm md:text-base max-w-xl">
              Notes on system design, backend architecture, and web security.
            </p>
          </div>
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
            {allPostsData.length} {allPostsData.length === 1 ? 'Article' : 'Articles'}
          </span>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {allPostsData.map((post, index) => {
            const wordsPerMinute = 200;
            const wordCount = post.content ? post.content.split(/\s+/).length : 0;
            const fallbackReadingTime = Math.ceil(wordCount / wordsPerMinute);
            const displayReadTime = post.readTime || (fallbackReadingTime > 0 ? `${fallbackReadingTime} min read` : '5 min read');

            return (
              <Link key={post.slug} href={`/${post.slug}`} className="group block h-full">
                <article className="h-full relative bg-neutral-900/50 hover:bg-neutral-900/80 border border-white/10 hover:border-white/25 rounded-2xl p-6 md:p-7 transition-colors flex flex-col justify-between overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 bg-makima-red/10 blur-[70px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />

                  <div className="relative z-10">
                    {/* Top Meta Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-zinc-400 mb-5">
                      <div className="flex items-center gap-3">
                        <span className="text-zinc-500">0{index + 1}</span>
                        {post.date && (
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                            {format(parseISO(post.date), 'MMM dd, yyyy')}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                          {displayReadTime}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] bg-white/5 border border-white/10 text-zinc-300 px-2.5 py-0.5 rounded-full">
                          <Volume2 className="w-3 h-3 text-makima-red" aria-hidden="true" />
                          <span>Audio</span>
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h2 className="text-xl md:text-2xl font-sans font-bold text-white group-hover:text-zinc-100 transition-colors leading-snug tracking-tight mb-3">
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Bottom Action Row */}
                  <div className="relative z-10 pt-5 mt-6 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs font-mono text-zinc-500">
                      Amber Bisht
                    </span>

                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/5 group-hover:bg-white text-zinc-200 group-hover:text-neutral-950 text-xs font-semibold transition-colors">
                      <span>Read Article</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>

        {allPostsData.length === 0 && (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl">
            <p className="text-gray-500">No blog posts found. Stay tuned!</p>
          </div>
        )}
      </div>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const allPostsData = getSortedPostsData();
  return {
    props: {
      allPostsData,
    },
  };
};
