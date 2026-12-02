import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, ChevronLeft, ChevronRight, FileText, Clock, BookOpen } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { blogPosts } from '../data/blogData.js';
import { getEnrichedPosts } from '../data/blogEnrichment.js';

const POSTS_PER_PAGE = 9;
const ENRICHED_POSTS = getEnrichedPosts(blogPosts);
const TOPICS = ['All', 'CPT & HCPCS Guides', 'ICD-10 Coding', 'Specialty Billing', 'EHR & RCM Tech', 'Compliance & Revenue'];

function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const featuredPost = ENRICHED_POSTS[0];

  const topicCounts = useMemo(() => {
    const counts = { All: ENRICHED_POSTS.length };
    for (const p of ENRICHED_POSTS) {
      counts[p.topic] = (counts[p.topic] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredPosts = useMemo(() => {
    return ENRICHED_POSTS.filter((post) => {
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.topic.toLowerCase().includes(q);
      const matchesTopic = selectedTopic === 'All' || post.topic === selectedTopic;
      return matchesSearch && matchesTopic;
    });
  }, [searchTerm, selectedTopic]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);

  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(start, start + POSTS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  const handleTopicChange = (topic) => {
    setSelectedTopic(topic);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      <main className="flex-grow">
        {/* Executive Editorial Spotlight Hero */}
        <section className="bg-[#0B1F2E] py-14 lg:py-20 text-white border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#132B3D] px-3.5 py-1 text-xs font-medium text-[#38BDF8] mb-4">
                <BookOpen className="w-3.5 h-3.5" />
                <span>TransMedex Editorial · {ENRICHED_POSTS.length} Field Guides</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.08]">
                Billing, Coding &amp; Revenue Cycle Resource Hub
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                AAPC-reviewed reference guides on CPT &amp; ICD-10 updates, state prompt-pay laws, EHR billing comparisons, and specialty denial defense.
              </p>
            </div>

            {/* Featured Lead Guide Card */}
            {featuredPost && (
              <div className="lg:col-span-6">
                <Link
                  to={`/resources/blog/${featuredPost.slug}`}
                  className="group block rounded-2xl border border-white/15 bg-[#132B3D] overflow-hidden shadow-2xl hover:border-[#38BDF8]/50 transition-colors"
                >
                  <div className="grid sm:grid-cols-12">
                    <div className="sm:col-span-5 h-48 sm:h-auto overflow-hidden bg-[#0B1F2E]">
                      <img
                        src={featuredPost.resolvedImage}
                        alt={featuredPost.title}
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                        loading="eager"
                        decoding="async"
                      />
                    </div>
                    <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#38BDF8]">
                          <span>FEATURED GUIDE</span>
                          <span className="text-slate-300">{featuredPost.readMinutes} min read</span>
                        </div>
                        <h2 className="mt-2 font-display text-lg sm:text-xl font-semibold text-white leading-snug group-hover:text-[#38BDF8] transition-colors line-clamp-2">
                          {featuredPost.title}
                        </h2>
                        <p className="mt-2 text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed">
                          {featuredPost.excerpt}
                        </p>
                      </div>
                      <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8]">
                        Read Lead Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Search & Topic Filters */}
        <section className="bg-white border-b border-[#E2E5E0] py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((topic) => (
                <button
                  key={topic}
                  onClick={() => handleTopicChange(topic)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                    selectedTopic === topic
                      ? 'bg-[#0B1F2E] text-white'
                      : 'bg-[#FAF9F6] text-[#42525E] border border-[#E2E5E0] hover:border-[#0284C7]/40 hover:text-[#0B1F2E]'
                  }`}
                >
                  {topic}{' '}
                  <span className={`ml-1 font-mono text-[11px] ${selectedTopic === topic ? 'text-[#38BDF8]' : 'text-slate-400'}`}>
                    ({topicCounts[topic] || 0})
                  </span>
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#42525E] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchTerm}
                onChange={handleSearchChange}
                placeholder="Search CPT guides, ICD-10..."
                aria-label="Search articles"
                className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-[#D4D8D1] bg-[#FAF9F6] text-[#0B1F2E] placeholder:text-[#42525E]/70 focus:outline-none focus:border-[#0284C7] focus:bg-white"
              />
            </div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-14 bg-[#FAF9F6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {paginatedPosts.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-[#E2E5E0]">
                <FileText className="w-10 h-10 text-[#42525E]/50 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-[#0B1F2E] mb-1">No matching articles</h3>
                <p className="text-sm text-[#42525E]">Try adjusting your search query or topic filter.</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginatedPosts.map((post) => (
                    <Link
                      key={post.id}
                      to={`/resources/blog/${post.slug}`}
                      className="group editorial-card overflow-hidden flex flex-col"
                    >
                      <div className="h-48 overflow-hidden bg-[#F1F3EF] relative border-b border-[#E2E5E0]">
                        {post.resolvedImage && (
                          <img
                            src={post.resolvedImage}
                            alt={post.title}
                            className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                            loading="lazy"
                            decoding="async"
                          />
                        )}
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="inline-block px-2.5 py-1 rounded bg-[#0284C7]/10 text-[11px] font-semibold text-[#0284C7]">
                            {post.topic}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-[#42525E] font-mono">
                            <Clock className="w-3 h-3" /> {post.readMinutes} min
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-semibold text-[#0B1F2E] leading-snug mb-2.5 group-hover:text-[#0284C7] transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-[#42525E] text-sm leading-relaxed line-clamp-3 mb-5 flex-grow">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] pt-3 border-t border-[#E2E5E0]">
                          Read guide <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-12 flex items-center justify-center gap-2">
                    <button
                      onClick={() => {
                        setCurrentPage((p) => Math.max(1, p - 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      disabled={currentPage === 1}
                      className="px-3.5 py-2 rounded-lg border border-[#E2E5E0] bg-white text-sm font-medium text-[#0B1F2E] disabled:opacity-40 hover:bg-[#FAF9F6] flex items-center gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" /> Prev
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => {
                          setCurrentPage(page);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`w-9 h-9 rounded-lg text-sm font-semibold transition-colors ${
                          currentPage === page
                            ? 'bg-[#0B1F2E] text-white'
                            : 'bg-white border border-[#E2E5E0] text-[#42525E] hover:bg-[#FAF9F6]'
                        }`}
                      >
                        {page}
                      </button>
                    ))}

                    <button
                      onClick={() => {
                        setCurrentPage((p) => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      disabled={currentPage === totalPages}
                      className="px-3.5 py-2 rounded-lg border border-[#E2E5E0] bg-white text-sm font-medium text-[#0B1F2E] disabled:opacity-40 hover:bg-[#FAF9F6] flex items-center gap-1"
                    >
                      Next <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default BlogPage;
