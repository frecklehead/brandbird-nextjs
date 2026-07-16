import { TrendingUp, Users, DollarSign, Eye, MousePointer, Share2 } from "lucide-react";
export const CampaignResults = () => {
  const campaigns = [{
    company: "TechNova",
    industry: "SaaS Platform",
    challenge: "Low conversion rates & poor lead quality",
    duration: "6 months",
    result: "320% increase in qualified leads",
    metric: "320%",
    color: "text-[#E4DCC9]",
    details: {
      leadIncrease: "320%",
      conversionRate: "12.8%",
      roi: "450%",
      impressions: "2.3M+"
    },
    services: ["Brand Strategy", "PPC Campaigns", "Landing Page Optimization"]
  }, {
    company: "GreenLeaf Co.",
    industry: "Sustainable E-commerce",
    challenge: "Poor brand awareness in competitive market",
    duration: "8 months",
    result: "850% growth in organic reach",
    metric: "850%",
    color: "text-[#e72212]",
    details: {
      reachGrowth: "850%",
      socialFollowers: "45K+",
      engagementRate: "8.7%",
      salesIncrease: "240%"
    },
    services: ["Social Media Strategy", "Content Marketing", "Influencer Partnerships"]
  }, {
    company: "UrbanFit",
    industry: "Fitness & Wellness",
    challenge: "Stagnant social media & low member retention",
    duration: "4 months",
    result: "500% boost in engagement",
    metric: "500%",
    color: "text-[#E4DCC9]",
    details: {
      engagement: "500%",
      memberRetention: "78%",
      newSignups: "180%",
      revenueGrowth: "165%"
    },
    services: ["Community Building", "Video Marketing", "Email Automation"]
  }];
  const getIcon = (metric: string) => {
    switch (metric) {
      case 'leadIncrease':
      case 'reachGrowth':
      case 'engagement':
        return <TrendingUp className="w-4 h-4" />;
      case 'conversionRate':
      case 'engagementRate':
        return <MousePointer className="w-4 h-4" />;
      case 'roi':
      case 'salesIncrease':
      case 'revenueGrowth':
        return <DollarSign className="w-4 h-4" />;
      case 'impressions':
        return <Eye className="w-4 h-4" />;
      case 'socialFollowers':
      case 'newSignups':
        return <Users className="w-4 h-4" />;
      case 'memberRetention':
        return <Share2 className="w-4 h-4" />;
      default:
        return <TrendingUp className="w-4 h-4" />;
    }
  };
  return <section className="bg-black py-[60px]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Flight Success Records</h2>
          <div className="w-24 h-1 bg-[#e72212] mx-auto mb-8"></div>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Real Brands. Real results. Real flight paths to success. Soaring New Heights</p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {campaigns.map((campaign, index) => <div key={index} className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg overflow-hidden hover:border-[#E4DCC9]/50 transition-all duration-300 group">
              {/* Header */}
              <div className="p-6 border-b border-gray-800">
                <div className="text-center mb-4">
                  <div className={`text-5xl font-bold ${campaign.color} mb-2`}>
                    {campaign.metric}
                  </div>
                  <div className="text-gray-400 text-sm uppercase tracking-wider mb-3">
                    {campaign.result}
                  </div>
                </div>
                
                <div className="text-center">
                  <h3 className="text-white font-semibold text-lg mb-1">{campaign.company}</h3>
                  <p className="text-[#E4DCC9] mb-2 text-base">{campaign.industry}</p>
                  <p className="text-gray-400 text-xs">{campaign.duration} campaign</p>
                </div>
              </div>

              {/* Challenge */}
              <div className="p-6 border-b border-gray-800">
                <h4 className="text-white font-medium mb-2">Challenge:</h4>
                <p className="text-gray-400 text-sm">{campaign.challenge}</p>
              </div>

              {/* Detailed Metrics */}
              <div className="p-6 border-b border-gray-800">
                <h4 className="text-white font-medium mb-4">Key Metrics:</h4>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(campaign.details).map(([key, value]) => <div key={key} className="flex items-center justify-between bg-black/30 rounded p-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[#E4DCC9]">
                          {getIcon(key)}
                        </span>
                        <span className="text-gray-400 text-xs capitalize">
                          {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                        </span>
                      </div>
                      <span className="text-white font-semibold text-sm">{value}</span>
                    </div>)}
                </div>
              </div>

              {/* Services Used */}
              <div className="p-6">
                <h4 className="text-white font-medium mb-3">Services Used:</h4>
                <div className="flex flex-wrap gap-2">
                  {campaign.services.map((service, serviceIndex) => <span key={serviceIndex} className="px-2 py-1 bg-[#E4DCC9]/10 text-[#E4DCC9] text-xs rounded border border-[#E4DCC9]/20">
                      {service}
                    </span>)}
                </div>
              </div>
            </div>)}
        </div>

        {/* Summary Stats */}
        <div className="mt-16 grid md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-gray-900/30 rounded-lg border border-gray-800">
            <div className="text-3xl font-bold text-[#E4DCC9] mb-2">50+</div>
            <div className="text-gray-400 text-sm">Successful Campaigns</div>
          </div>
          <div className="text-center p-6 bg-gray-900/30 rounded-lg border border-gray-800">
            <div className="text-3xl font-bold text-[#e72212] mb-2">400%</div>
            <div className="text-gray-400 text-sm">Average ROI</div>
          </div>
          <div className="text-center p-6 bg-gray-900/30 rounded-lg border border-gray-800">
            <div className="text-3xl font-bold text-[#E4DCC9] mb-2">$10M+</div>
            <div className="text-gray-400 text-sm">Revenue Generated</div>
          </div>
          <div className="text-center p-6 bg-gray-900/30 rounded-lg border border-gray-800">
            <div className="text-3xl font-bold text-[#e72212] mb-2">98%</div>
            <div className="text-gray-400 text-sm">Client Satisfaction</div>
          </div>
        </div>
      </div>
    </section>;
};