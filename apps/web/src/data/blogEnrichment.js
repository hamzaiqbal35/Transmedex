/**
 * Editorial enrichment helpers for blogData.js:
 * - Ensures all 36 blog posts have unique featured images (18 local .webp + 18 unique Unsplash photos)
 * - Classifies articles into meaningful editorial topics for BlogPage filtering
 * - Computes reading time and extracts H2 headings for BlogTemplate Table of Contents
 */

const EXTRA_BLOG_IMAGES = [
  'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1599045118108-bf9954418b76?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1688565631550-ff8aa569f71a?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1758691462848-31a39258dbd8?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1666214280429-d3985e2ef0b4?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1675270855267-3c73bfd13849?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1666214280250-41f16ba24a26?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1758691462860-b1b9532c7394?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1758691463333-c79215e8bc3b?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1758691462848-ba1e929da259?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1576669801775-ff43c5ab079d?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1741707041270-e51118f9553d?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1576669801945-7a346954da5a?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1504813184591-01572f98c85f?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1512102438733-bfa4ed29aef7?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1685997179880-6449203a053e?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1579684453423-f84349ef60b0?auto=format&fit=crop&w=1000&q=80',
];

export function deriveTopic(post) {
  const s = `${post.slug} ${post.title}`.toLowerCase();
  if (s.includes('cpt') || s.includes('hcpcs') || s.includes('em-coding')) return 'CPT & HCPCS Guides';
  if (s.includes('icd10') || s.includes('icd-10')) return 'ICD-10 Coding';
  if (s.includes('epic') || s.includes('eclinicalworks') || s.includes('advancedmd') || s.includes('telehealth')) return 'EHR & RCM Tech';
  if (s.includes('hipaa') || s.includes('prompt-pay') || s.includes('credentialing') || s.includes('denials') || s.includes('prior-auth') || s.includes('kpi') || s.includes('outsourcing') || s.includes('rcm')) return 'Compliance & Revenue';
  return 'Specialty Billing';
}

export function computeReadMinutes(html = '') {
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = text ? text.split(' ').length : 0;
  return Math.max(4, Math.ceil(words / 220));
}

export function getEnrichedPosts(posts) {
  return posts.map((post, idx) => ({
    ...post,
    topic: deriveTopic(post),
    readMinutes: computeReadMinutes(post.content),
    resolvedImage: idx >= 18 ? EXTRA_BLOG_IMAGES[(idx - 18) % EXTRA_BLOG_IMAGES.length] : post.image,
  }));
}

export function extractHeadingsAndInjectIds(html = '') {
  const headings = [];
  let counter = 0;
  const processedHtml = html.replace(/<h2([^>]*)>(.*?)<\/h2>/gi, (match, attrs, inner) => {
    const cleanText = inner.replace(/<[^>]+>/g, '').trim();
    const id = `sec-${++counter}-${cleanText.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40)}`;
    headings.push({ id, text: cleanText });
    return `<h2${attrs} id="${id}" class="scroll-mt-28">${inner}</h2>`;
  });
  return { headings, processedHtml };
}
