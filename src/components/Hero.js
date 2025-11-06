import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient and geometric shapes */}
      <div className="absolute inset-0 hero-bg">
        {/* Geometric shapes */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          {/* Large circle */}
          <div className="w-96 h-96 rounded-full border-2 border-blue-500/30 animate-pulse-slow"></div>
          {/* Inner circle */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-sm"></div>
          {/* Grid lines */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent transform rotate-45"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent transform -rotate-45"></div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm mb-8">
          <span className="text-blue-400 text-sm font-medium">YOUR ON-CHAIN CREDIT MATTERS</span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
          Redefining <span className="text-gradient">Web3 Credit</span>
          <br />
          Boundaries
        </h1>

        {/* Description */}
        <p className="text-lg sm:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Creditlink aims to build an AI-driven on-chain identity verification and credit scoring
          system, advancing the transformation of Web3 financial services toward collateral-free
          and inclusive access
        </p>

        {/* CTA Button */}
        <button className="btn-outline text-lg px-8 py-4">
          Score Me
        </button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-blue-500/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-blue-500 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;