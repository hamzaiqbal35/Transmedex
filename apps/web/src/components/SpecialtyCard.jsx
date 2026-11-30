import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import IconComponent from '@/components/IconComponent.jsx';

function SpecialtyCard({ title, description, icon, link }) {
  return (
    <Link to={link} className="block h-full group">
      <div className="editorial-card p-6 flex flex-col h-full">
        <div className="w-11 h-11 rounded-lg bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center mb-4 group-hover:bg-[#0284C7] group-hover:text-white transition-colors duration-200">
          <IconComponent name={icon} className="w-5 h-5" />
        </div>
        <h3 className="text-lg font-semibold mb-2 text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors">{title}</h3>
        <p className="text-sm text-[#42525E] leading-relaxed mb-4 flex-grow">{description}</p>
        <div className="flex items-center text-[#0284C7] text-sm font-semibold">
          View details
          <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform duration-200" />
        </div>
      </div>
    </Link>
  );
}

export default SpecialtyCard;
