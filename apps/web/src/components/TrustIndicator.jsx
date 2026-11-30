import React from 'react';

function TrustIndicator({ value, label, icon: Icon }) {
  return (
    <div className="text-center">
      <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-[#0284C7] flex items-center justify-center">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className="font-display text-4xl font-semibold text-[#0B1F2E] mb-1.5 tabular-nums">
        {value}
      </div>
      <p className="text-sm text-[#42525E] font-medium">{label}</p>
    </div>
  );
}

export default TrustIndicator;
