import React from 'react';
import { Landmark, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

export const GovernmentSchemes: React.FC = () => {
  const schemes = [
    {
      title: "PM-KISAN",
      description: "Pradhan Mantri Kisan Samman Nidhi - Direct income support of ₹6,000 per year to all landholding farmers.",
      benefits: ["Direct Cash Transfer", "Financial Stability", "Low Documentation"],
      link: "https://pmkisan.gov.in/"
    },
    {
      title: "PMFBY",
      description: "Pradhan Mantri Fasal Bima Yojana - Crop insurance scheme to provide financial support to farmers suffering crop loss.",
      benefits: ["Low Premium", "Full Sum Insured", "Post-harvest Loss Coverage"],
      link: "https://pmfby.gov.in/"
    },
    {
      title: "Soil Health Card",
      description: "Assists State Governments to issue Soil Health Cards to all farmers in the country.",
      benefits: ["Soil Nutrient Analysis", "Fertilizer Recommendations", "Improved Yield"],
      link: "https://soilhealth.dac.gov.in/"
    },
    {
      title: "Kisan Credit Card (KCC)",
      description: "Provides farmers with timely access to credit for agricultural and allied activities.",
      benefits: ["Low Interest Rates", "Flexible Repayment", "Insurance Coverage"],
      link: "https://www.rbi.org.in/"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-emerald-800">Government Schemes</h2>
        <p className="text-emerald-600">Stay updated with the latest agricultural policies and financial aids.</p>
      </div>

      <div className="grid gap-6">
        {schemes.map((scheme, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-emerald-50 hover:border-emerald-200 transition-all group">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600">
                  <Landmark size={24} />
                </div>
                <h3 className="text-xl font-bold text-emerald-900">{scheme.title}</h3>
              </div>
              <a 
                href={scheme.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-600 transition-colors"
              >
                <ArrowRight size={20} />
              </a>
            </div>
            <p className="mt-4 text-emerald-700 leading-relaxed">{scheme.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {scheme.benefits.map((benefit, j) => (
                <span key={j} className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full flex items-center space-x-1">
                  <ShieldCheck size={12} />
                  <span>{benefit}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-emerald-900 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <h3 className="text-2xl font-bold">Need help with applications?</h3>
          <p className="text-emerald-100 max-w-md">Our AI assistant can guide you through the eligibility criteria and required documents for these schemes.</p>
          <button className="bg-white text-emerald-900 px-8 py-3 rounded-xl font-bold hover:bg-emerald-50 transition-colors flex items-center space-x-2">
            <HelpCircle size={20} />
            <span>Ask KisanAI</span>
          </button>
        </div>
        <div className="absolute -right-12 -bottom-12 opacity-10">
          <Landmark size={240} />
        </div>
      </div>
    </div>
  );
};
