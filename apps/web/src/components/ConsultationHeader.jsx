import React from 'react';
import { Link } from 'react-router-dom';

function ContactUsHeader() {
  return (
    <header className="bg-[#FAF9F6] border-b border-[#E2E5E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center py-4">
          <Link to="/" className="flex items-center">
            <img
              src="/logo.png"
              alt="TransMedex Logo"
              className="h-10 w-auto object-contain"
              width="180"
              height="44"
              decoding="async"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}

export default ContactUsHeader;
