import React from 'react';

const Roadmap = () => {
  const roadmapData = [
    {
      quarter: 'Jan, 2025',
      title: 'Foundation & Research',
      items: [
        'Team formation and initial funding',
        'Market research and competitive analysis',
        'Technical architecture design',
        'Whitepaper development',
        'Community building initiation',
        'Partnership exploration',
        'Regulatory compliance research'
      ]
    },
    {
      quarter: 'July, 2025',
      title: 'MVP Development',
      items: [
        'Core platform development',
        'Smart contract development',
        'Basic credit scoring algorithm',
        'User interface design',
        'Security audit preparation',
        'Beta testing program',
        'Documentation creation'
      ]
    },
    {
      quarter: 'August, 2025',
      title: 'Testing & Validation',
      items: [
        'Comprehensive testing phase',
        'Security audits completion',
        'Bug fixes and optimization',
        'User feedback integration',
        'Performance optimization',
        'Scalability testing',
        'Final preparations for launch'
      ]
    },
    {
      quarter: 'September, 2025',
      title: 'Alpha Launch',
      items: [
        'Limited alpha release',
        'Early adopter onboarding',
        'Real-world testing',
        'Feedback collection',
        'Iterative improvements',
        'Community growth',
        'Partnership activations'
      ]
    },
    {
      quarter: 'Q1 2026',
      title: 'Public Beta',
      items: [
        'Public beta launch',
        'Expanded user base',
        'Advanced features rollout',
        'Integration partnerships',
        'Marketing campaign launch',
        'Token economics finalization',
        'Governance framework setup'
      ]
    },
    {
      quarter: 'December, 2025',
      title: 'Platform Enhancement',
      items: [
        'AI/ML model improvements',
        'Advanced analytics dashboard',
        'Multi-chain support',
        'Enhanced security features',
        'API development',
        'Third-party integrations',
        'Mobile application development'
      ]
    },
    {
      quarter: 'November, 2025',
      title: 'Ecosystem Expansion',
      items: [
        'DeFi protocol integrations',
        'Cross-chain compatibility',
        'Institutional partnerships',
        'Developer tools release',
        'Educational content creation',
        'Community governance launch',
        'Global market expansion'
      ]
    },
    {
      quarter: 'October, 2025',
      title: 'Full Production',
      items: [
        'Full platform launch',
        'Complete feature set',
        'Global availability',
        'Enterprise solutions',
        'Advanced credit products',
        'Regulatory compliance',
        'Long-term sustainability'
      ]
    },
    {
      quarter: 'Q2 2026',
      title: 'Future Innovation',
      items: [
        'Next-generation features',
        'AI-powered insights',
        'Predictive analytics',
        'Advanced risk management',
        'Global partnerships',
        'Research & development',
        'Continuous innovation'
      ]
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Creditlink 2025 Roadmap
          </h2>
        </div>

        {/* Roadmap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {roadmapData.map((item, index) => (
            <div key={index} className="roadmap-item">
              {/* Timeline dot */}
              <div className="roadmap-dot"></div>
              
              {/* Connector line (except for last items in each row) */}
              {(index + 1) % 4 !== 0 && index !== roadmapData.length - 1 && (
                <div className="roadmap-connector hidden lg:block"></div>
              )}
              
              {/* Quarter badge */}
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 mb-4">
                <span className="text-blue-400 text-sm font-medium">{item.quarter}</span>
              </div>
              
              {/* Title */}
              <h3 className="text-lg font-semibold mb-4 text-white">
                {item.title}
              </h3>
              
              {/* Items list */}
              <ul className="space-y-2">
                {item.items.map((listItem, itemIndex) => (
                  <li key={itemIndex} className="text-sm text-gray-300 flex items-start">
                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                    {listItem}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Roadmap;