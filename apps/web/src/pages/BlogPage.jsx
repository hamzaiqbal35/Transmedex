import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { blogPosts } from '../data/blogData.js';

const POSTS_PER_PAGE = 9;
const categories = ['All', ...new Set(blogPosts.map((p) => p.category))];

function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);

  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(start, start + POSTS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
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
        {/* Hero */}
        <section className="bg-[#0B1F2E] py-16 sm:py-20 text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white mb-4">
              Billing &amp; Coding Resource Hub
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Practical reference guides on CPT &amp; ICD-10 updates, payer compliance, and healthcare revenue cycle performance.
            </p>
          </div>
        </section>

        {/* Search & Category Filters */}
        <section className="bg-white border-b border-[#E2E5E0] py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#0B1F2E] text-white'
                      : 'bg-[#FAF9F6] text-[#42525E] border border-[#E2E5E0] hover:border-[#0284C7]/40 hover:text-[#0B1F2E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#42525E] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchTerm}
                onChange={handleSearchChange}
                placeholder="Search CPT guides, topics..."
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
                <p className="text-sm text-[#42525E]">Try adjusting your search query or category filter.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedPosts.map((post) => (
                  <Link
                    key={post.id}
                    to={`/resources/blog/${post.slug}`}
                    className="group editorial-card flex flex-col h-full overflow-hidden"
                  >
                    <div className="relative h-48 overflow-hidden bg-[#F1F3EF] shrink-0 border-b border-[#E2E5E0]">
                      {post.image ? (
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#F1F3EF]" />
                      )}
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#0B1F2E]/90 text-[11px] font-semibold text-white">
                        {post.category}
                      </span>
                    </div>

                    <div className="flex flex-col flex-1 p-6">
                      <h2 className="font-sans text-lg font-semibold text-[#0B1F2E] leading-snug mb-2 group-hover:text-[#0284C7] transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="text-[#42525E] text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-1.5 text-[#0284C7] font-semibold text-sm">
                        Read article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  aria-label="Previous page"
                  className="w-10 h-10 rounded-lg flex items-center justify-center border border-[#E2E5E0] bg-white text-[#42525E] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-semibold transition-colors tabular-nums ${
                      currentPage === page
                        ? 'bg-[#0B1F2E] text-white'
                        : 'border border-[#E2E5E0] bg-white text-[#42525E] hover:border-[#0284C7] hover:text-[#0B1F2E]'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  aria-label="Next page"
                  className="w-10 h-10 rounded-lg flex items-center justify-center border border-[#E2E5E0] bg-white text-[#42525E] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors disabled:opacity-40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default BlogPage;
