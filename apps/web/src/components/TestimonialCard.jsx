import React from 'react';
import { Quote } from 'lucide-react';

function TestimonialCard({ quote, author, role }) {
  return (
    <div className="break-inside-avoid mb-6 editorial-card p-6">
      <Quote className="w-6 h-6 text-[#0284C7]/35 mb-4" />
      <p className="text-[#0B1F2E] leading-relaxed mb-4">"{quote}"</p>
      <div className="border-t border-[#E2E5E0] pt-4">
        <p className="font-semibold text-[#0B1F2E]">{author}</p>
        <p className="text-sm text-[#42525E]">{role}</p>
      </div>
    </div>
  );
}

export default TestimonialCard;
