"use client";
import { ArrowUpRight, TrendingUp, Users, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
export const CaseStudies = () => {
  const navigate = useRouter();
  const caseStudies = [{
    id: 1,
    title: "We Spent ~$82 on Ads and Closed ~$9k USD — Here's How",
    category: "Case Studies",
    results: "92.46x ROAS",
    description: "Helped WoM-Holdings turn Rs. 11,000 ad spend into Rs. 11,00,000+ revenue with strategic B2B lead generation.",
    metrics: [{ label: "Ad Spend", value: "$82.37" }, { label: "Revenue", value: "$9,400+" }, { label: "ROAS", value: "92.46x" }],
    color: "bg-[#E4DCC9]"
  }, {
    id: 2,
    title: "How We Got 1112% ROI For Oldtown Food With Just Rs. 1.65 Lakhs In Ad Spend",
    category: "Restaurant Marketing",
    results: "+1112% ROI",
    description: "Messaging-focused campaign for Oldtown Food generating 2,579 conversations and Rs. 52+ Lakhs monthly revenue.",
    metrics: [{ label: "Conversations", value: "2,579" }, { label: "Monthly Revenue", value: "Rs. 52+ L" }, { label: "ROI", value: "+1112%" }],
    color: "bg-[#e72212]"
  }, {
    id: 3,
    title: "How We Generated 1 Crore+ Revenue for Medanta Hospital",
    category: "Healthcare Marketing",
    results: "NPR 1.1-4.1 Cr",
    description: "Strategic healthcare marketing for Dr. Subarna Poudel's Medanta Hospital generating massive revenue through trust-building and patient support.",
    metrics: [{ label: "Conversations", value: "15,710" }, { label: "Conversions", value: "1,100+" }, { label: "Revenue", value: "NPR 1.1-4.1 Cr" }],
    color: "bg-[#10b981]"
  }];
  const handleViewCase = (id: number) => {
    navigate.push(`/case-study/${id}`);
  };
  return <section className="py-16 sm:py-20 bg-muted/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Case Studies</h2>
          <div className="w-16 h-0.5 bg-[#FFB800] mx-auto mb-6"></div>
          <p className="text-base text-muted-foreground max-w-xl mx-auto">
            Witness how we've helped brands spread their wings and soar to new heights.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
          {caseStudies.map(study => <div key={study.id} className="bg-card border border-border/60 rounded-2xl p-4 sm:p-6 hover:border-primary/40 transition-colors duration-300 group cursor-pointer">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-muted-foreground uppercase tracking-wide">{study.category}</span>
              </div>
              
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2">{study.title}</h3>
              <p className="text-muted-foreground text-sm sm:text-base mb-3 sm:mb-4">{study.description}</p>
              
              <div className={`text-xl sm:text-2xl font-bold ${study.color === 'bg-[#e72212]' ? 'text-primary' : 'text-foreground'} mb-4 sm:mb-6`}>
                {study.results}
              </div>
              
              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                {study.metrics.map((metric, index) => <div key={index} className="flex justify-between items-center">
                    <span className="text-muted-foreground text-sm sm:text-base">{metric.label}</span>
                    <span className="text-foreground font-semibold text-sm sm:text-base">{metric.value}</span>
                  </div>)}
              </div>
              
              <Button onClick={() => handleViewCase(study.id)} variant="outline" className="w-full border-primary/30 text-primary hover:!bg-primary hover:!text-white hover:!border-primary transition-all rounded-full">
                View Case Study
                <ArrowUpRight className="w-4 h-4 ml-2" />
              </Button>
            </div>)}
        </div>
      </div>
    </section>;
};