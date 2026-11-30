import React from 'react';
import StatePageTemplate from './StatePageTemplate.jsx';

function TexasPage() {
  const challenges = [
    { title: 'Prompt-Pay and Clean-Claim Deadlines', desc: 'Texas carriers can deny or delay payment if claims miss the 95-day filing window, and clean claims must meet strict payment timelines.' },
    { title: 'Prior Authorization and Utilization Review', desc: 'Many services need preauthorization, and Texas requires certified reviewers and same-specialty oversight, which slows revenue cycles.' },
    { title: 'Balance Billing Restrictions', desc: 'Texas and federal surprise billing rules limit out-of-network patient billing for emergencies and certain facility-based care, forcing careful claims handling.' },
    { title: 'Texas Medicaid Managed-Care Complexity', desc: 'HHSC and TMHP rules are plan-specific and updated regularly, so practices face frequent billing edits, denials, and resubmissions.' },
  ];

  const locations = [
    { name: 'Andrews County', image: '/images/states/tx-andrews.jpg' },
    { name: 'Aransas County', image: '/images/states/tx-aransas.jpg' },
    { name: 'Bexar County', image: '/images/states/tx-bexar.jpg' },
    { name: 'Tarrant County', image: '/images/states/tx-tarrant.jpg' },
    { name: 'Collin County', image: '/images/states/tx-collin.jpg' },
    { name: 'Travis County', image: '/images/states/tx-travis.jpg' },
  ];

  return (
    <StatePageTemplate 
      stateName="Texas"
      seoDescription="Expert medical billing services in Texas. AAPC-certified coders and strict compliance with Texas prompt-pay and payer regulations."
      heroImage="/images/states/tx-hero.jpg"
      challenges={challenges}
      cities={locations}
      locationType="Counties"
    />
  );
}

export default TexasPage;
