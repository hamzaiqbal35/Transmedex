import React, { useMemo, useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Twitter, Linkedin, Facebook, FileSearch, Check, Clock, List } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { blogPosts } from '@/data/blogData.js';
import { getEnrichedPosts, extractHeadingsAndInjectIds } from '@/data/blogEnrichment.js';

const ENRICHED_POSTS = getEnrichedPosts(blogPosts);

function BlogTemplate() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  const post = useMemo(() => ENRICHED_POSTS.find((p) => p.slug === slug), [slug]);

  const { headings, processedHtml } = useMemo(() => {
    if (!post) return { headings: [], processedHtml: '' };
    return extractHeadingsAndInjectIds(post.content);
  }, [post]);

  const relatedPosts = useMemo(() => {
    if (!post) return [];
    const sameTopic = ENRICHED_POSTS.filter((p) => p.topic === post.topic && p.id !== post.id);
    const pool = sameTopic.length >= 3 ? sameTopic : ENRICHED_POSTS.filter((p) => p.id !== post.id);
    return pool.slice(0, 3);
  }, [post]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      setReadProgress(Math.min(100, Math.round((window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F2E]">
        <Header />
        <div className="flex-grow flex flex-col items-center justify-center p-6 text-center">
          <div className="w-14 h-14 rounded-full bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center mb-4">
            <FileSearch className="w-7 h-7" />
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#0B1F2E] mb-2">Article Not Found</h1>
          <p className="text-[#42525E] mb-8 max-w-md text-sm sm:text-base">
            We could not find the article you were looking for. It may have been moved or renamed.
          </p>
          <button onClick={() => navigate('/resources/blog')} className="btn-primary-brand">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const shareUrl = encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '');
  const shareTitle = encodeURIComponent(post.title);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent pointer-events-none">
        <div
          className="h-full bg-[#0284C7] transition-[width] duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <main className="flex-grow pt-10 pb-20">
        {/* Article Header */}
        <section className="pb-10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/resources/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#42525E] hover:text-[#0284C7] transition-colors mb-7"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to all articles
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="px-3 py-1 rounded bg-[#0B1F2E] text-xs font-semibold text-white">
                {post.topic}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#42525E] font-mono">
                <Clock className="w-3.5 h-3.5 text-[#0284C7]" /> {post.readMinutes} min read
              </span>
              <span className="text-xs font-medium text-[#059669] bg-[#10B981]/10 px-2.5 py-1 rounded">
                AAPC Coding Reviewed
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B1F2E] leading-[1.12] mb-5">
              {post.title}
            </h1>

            <p className="text-lg text-[#42525E] leading-relaxed max-w-3xl">
              {post.excerpt}
            </p>
          </div>
        </section>

        {/* Featured Image */}
        {post.resolvedImage && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
            <div className="w-full h-64 sm:h-80 lg:h-[420px] rounded-2xl overflow-hidden border border-[#E2E5E0] bg-white shadow-sm">
              <img
                src={post.resolvedImage}
                alt={post.title}
                className="w-full h-full object-cover object-center"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        )}

        {/* Article Body & Sticky TOC Sidebar */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-10 items-start">
            <article className="flex-1 min-w-0 bg-white rounded-2xl border border-[#E2E5E0] p-6 sm:p-10 shadow-sm">
              <style>{`
                .blog-content p { margin-bottom: 1.25rem; color: #42525E; line-height: 1.8; font-size: 1.03rem; }
                .blog-content p.lead { font-size: 1.18rem; color: #0B1F2E; font-weight: 500; line-height: 1.75; margin-bottom: 2rem; }
                .blog-content h2 { font-family: 'Fraunces', Georgia, serif; font-size: 1.65rem; font-weight: 600; color: #0B1F2E; margin-top: 2.25rem; margin-bottom: 0.9rem; padding-bottom: 0.45rem; border-bottom: 1px solid #E2E5E0; }
                .blog-content h3 { font-size: 1.15rem; font-weight: 600; color: #0B1F2E; margin-top: 1.6rem; margin-bottom: 0.55rem; }
                .blog-content ul, .blog-content ol { padding-left: 1.5rem; margin-bottom: 1.25rem; color: #42525E; }
                .blog-content ul { list-style-type: disc; }
                .blog-content ol { list-style-type: decimal; }
                .blog-content li { margin-bottom: 0.45rem; line-height: 1.7; }
                .blog-content strong { color: #0B1F2E; font-weight: 600; }
                .blog-content a { color: #0284C7; text-decoration: underline; }
                .blog-content table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.92rem; border: 1px solid #E2E5E0; }
                .blog-content th { background: #F1F3EF; color: #0B1F2E; font-weight: 600; padding: 0.75rem 1rem; text-align: left; border-bottom: 1px solid #E2E5E0; }
                .blog-content td { padding: 0.65rem 1rem; border-bottom: 1px solid #E2E5E0; color: #42525E; }
                .blog-content tr:last-child td { border-bottom: none; }
                .blog-content .callout { background: #FAF9F6; border-left: 3px solid #0284C7; border-radius: 0.75rem; padding: 1.25rem 1.5rem; margin: 1.75rem 0; font-size: 1rem; color: #0B1F2E; font-weight: 500; line-height: 1.7; }
              `}</style>
              <div
                className="blog-content"
                dangerouslySetInnerHTML={{ __html: processedHtml }}
              />
            </article>

            <aside className="w-full lg:w-72 shrink-0 lg:sticky lg:top-28 space-y-6">
              {headings.length > 0 && (
                <div className="bg-white rounded-2xl border border-[#E2E5E0] p-6 shadow-sm">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] mb-3.5">
                    <List className="w-3.5 h-3.5" />
                    <span>On This Page</span>
                  </div>
                  <nav aria-label="Article table of contents" className="space-y-1.5">
                    {headings.map((h) => (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        className="block rounded-lg px-2.5 py-1.5 text-xs sm:text-sm text-[#42525E] hover:bg-[#FAF9F6] hover:text-[#0B1F2E] transition-colors leading-snug"
                      >
                        {h.text}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              <div className="space-y-6 bg-white rounded-2xl border border-[#E2E5E0] p-6 shadow-sm">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-lg bg-[#0B1F2E] text-white flex items-center justify-center font-semibold text-sm">
                    TM
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0B1F2E] text-sm">TransMedex Editorial</h4>
                    <p className="text-xs text-[#42525E]">Certified Coding &amp; RCM Team</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E5E0]">
                  <h4 className="text-xs font-semibold text-[#42525E] uppercase tracking-wider mb-3">Share guide</h4>
                  <div className="flex gap-2">
                    <a
                      href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Share on X"
                      className="w-9 h-9 rounded-lg bg-[#FAF9F6] border border-[#E2E5E0] flex items-center justify-center text-[#42525E] hover:bg-[#0B1F2E] hover:text-white transition-colors"
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Share on LinkedIn"
                      className="w-9 h-9 rounded-lg bg-[#FAF9F6] border border-[#E2E5E0] flex items-center justify-center text-[#42525E] hover:bg-[#0284C7] hover:text-white transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Share on Facebook"
                      className="w-9 h-9 rounded-lg bg-[#FAF9F6] border border-[#E2E5E0] flex items-center justify-center text-[#42525E] hover:bg-[#0284C7] hover:text-white transition-colors"
                    >
                      <Facebook className="w-4 h-4" />
                    </a>
                    <button
                      onClick={handleCopy}
                      aria-label="Copy article link"
                      className="w-9 h-9 rounded-lg bg-[#FAF9F6] border border-[#E2E5E0] flex items-center justify-center text-[#42525E] hover:bg-[#0B1F2E] hover:text-white transition-colors"
                    >
                      {copied ? <Check className="w-4 h-4 text-[#059669]" /> : <Share2 className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E5E0]">
                  <p className="text-xs text-[#42525E] leading-relaxed mb-3">
                    Want our coders to audit these rules on your claims?
                  </p>
                  <Link to="/contact" className="btn-primary-brand w-full py-2.5 text-xs justify-center">
                    Request Free A/R Audit
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="mt-16 pt-14 border-t border-[#E2E5E0]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-display text-2xl font-semibold text-[#0B1F2E]">More in {post.topic}</h3>
                <Link to="/resources/blog" className="text-sm font-semibold text-[#0284C7] hover:text-[#0369A1]">
                  View all guides
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.id}
                    to={`/resources/blog/${related.slug}`}
                    className="group editorial-card overflow-hidden flex flex-col"
                  >
                    <div className="h-40 overflow-hidden bg-[#F1F3EF] border-b border-[#E2E5E0]">
                      {related.resolvedImage && (
                        <img
                          src={related.resolvedImage}
                          alt={related.title}
                          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                          loading="lazy"
                          decoding="async"
                        />
                      )}
                    </div>
                    <div className="p-5 flex-1">
                      <span className="font-mono text-[11px] font-semibold text-[#0284C7]">{related.readMinutes} min read</span>
                      <h4 className="mt-1 text-base font-semibold text-[#0B1F2E] leading-snug mb-2 group-hover:text-[#0284C7] transition-colors line-clamp-2">
                        {related.title}
                      </h4>
                      <p className="text-[#42525E] text-sm leading-relaxed line-clamp-2">
                        {related.excerpt}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default BlogTemplate;
