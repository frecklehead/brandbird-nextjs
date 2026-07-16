import type { Metadata } from "next";
import { Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "Contact | Brand Bird",
  description: "Get in touch with Brand Bird to start your website, branding, or marketing project.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-44 md:pb-20 relative z-20">
        <div className="container-bb">
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Ready to Spread Your Wings?</h1>
            <div className="w-16 h-0.5 bg-[#E50913] mx-auto mb-6"></div>
            <p className="text-base text-muted-foreground max-w-xl mx-auto">
              Every soaring brand story begins with a single conversation. Let's write yours.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-8">
              <h3 className="text-2xl font-semibold text-foreground mb-8">Connect with the Nest</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-foreground font-semibold mb-1">Direct Flight Line</h4>
                    <p className="text-muted-foreground">+977-9821812699</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-foreground font-semibold mb-1">Message the Nest</h4>
                    <p className="text-muted-foreground">brandbirdagency@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-foreground font-semibold mb-1">Business Hours</h4>
                    <p className="text-muted-foreground">Sun – Fri, 10:00 AM – 6:00 PM (NPT)</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 bg-card border border-border/50 rounded-2xl p-8 shadow-[0_0_30px_-10px_rgba(229,9,19,0.1)]">
                 <h4 className="text-xl font-semibold mb-4">Location</h4>
                 <p className="text-muted-foreground">Kathmandu, Nepal<br/>Working remotely with clients across Nepal and beyond.</p>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="bg-card border border-border/50 rounded-3xl p-8 sm:p-10 shadow-glass">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Send a Message</h3>
              <form className="space-y-6" action="#" method="POST">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                  <input id="name" name="name" type="text" required className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-foreground" placeholder="Your name" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                  <input id="email" name="email" type="email" required className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-foreground" placeholder="your@email.com" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                  <textarea id="message" name="message" required rows={4} className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-foreground resize-none" placeholder="How can we help you fly?"></textarea>
                </div>
                <Button type="submit" className="w-full py-6 text-base font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90">
                  Book a Flight
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="container-bb pb-24 md:pb-28 relative z-20">
        <SectionHeading eyebrow="FAQ" title="Before you reach out" align="center" />
        <div className="mx-auto mt-10 max-w-2xl bg-card border border-border/50 rounded-2xl p-6 shadow-glass">
          <FAQAccordion />
        </div>
      </section>
    </>
  );
}
