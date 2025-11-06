import React from 'react';
import { Zap, Target, Award, TrendingUp, Globe, Lock } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Zap,
      title: 'DeFi Lending',
      description: 'Utilize DeFi protocols to offer peer-to-peer lending services with competitive rates and transparent terms.'
    },
    {
      icon: Globe,
      title: 'DAO Governance',
      description: 'Implement decentralized governance mechanisms allowing token holders to participate in key decisions.'
    },
    {
      icon: Award,
      title: 'Credit Asset Issuance',
      description: 'Issue tokenized credit assets that represent borrowing capacity and creditworthiness on-chain.'
    },
    {
      icon: Target,
      title: 'Targeted Airdrops',
      description: 'Execute strategic token distributions to users based on their credit scores and platform engagement.'
    },
    {
      icon: TrendingUp,
      title: 'Social Reputation',
      description: 'Leverage social signals and community interactions to enhance credit scoring accuracy.'
    },
    {
      icon: Lock,
      title: 'Credit Derivatives',
      description: 'Create sophisticated financial instruments that allow users to hedge and trade credit risk.'
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            All-in-one Onchain Credit
            <br />
            Solution
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Creditlink offers an all-in-one on-chain credit solution for DeFi Lending, DAO Governance,
            Credit Asset Issuance, Targeted Airdrops, Social Reputation, and Credit Derivatives.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="feature-card group hover:scale-105 transition-transform duration-300">
                <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg mb-4 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Newsletter Section */}
        <div className="mt-20 text-center">
          <p className="text-gray-400 mb-4">
            Join our newsletter for the latest insights on Web3 Credit, DeFi
            <br />
            innovations & Ecosystem.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;