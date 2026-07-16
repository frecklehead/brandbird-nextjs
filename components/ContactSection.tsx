"use client";
import { Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
export const ContactSection = () => {
  const navigate = useRouter();
  const handleBookFlight = () => {
    navigate.push('/consultation');
  };
  return <section id="contact" className="py-16 sm:py-20 bg-muted/10">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 sm:mb-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Ready to Spread Your Wings?</h2>
        <div className="w-16 h-0.5 bg-[#FFB800] mx-auto mb-6"></div>
        <p className="text-base text-muted-foreground max-w-xl mx-auto">
          Every soaring brand story begins with a single conversation. Let's write yours.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 sm:gap-12 items-center">
        {/* Contact Info */}
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-6 sm:mb-8">Connect with the Nest</h3>

          <div className="space-y-6">
            <div className="flex items-start space-x-3 sm:space-x-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div>
                <h4 className="text-foreground font-semibold mb-1">Direct Flight Line</h4>
                <p className="text-muted-foreground">+977-9821812699</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 sm:space-x-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div>
                <h4 className="text-foreground font-semibold mb-1">Message the Nest</h4>
                <p className="text-muted-foreground">brandbirdagency@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 sm:space-x-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div>
                <h4 className="text-foreground font-semibold mb-1">Swift Response</h4>
                <p className="text-muted-foreground">Within 3-6 hours</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center lg:text-left">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">Your Flight Path Awaits</h3>
          <p className="text-base sm:text-lg text-muted-foreground mb-8">
            From nest to sky, we'll guide your brand's journey to unprecedented heights.
            Let's chart your course together.
          </p>

          <Button onClick={handleBookFlight} className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium rounded-full py-3 px-8 text-sm">Schedule Free Consultation</Button>

          <div className="mt-6 text-sm text-muted-foreground">
            <p>Free Strategy Session • No strings attached • 30 minutes of Pure Focus</p>
          </div>
        </div>
      </div>
    </div>
  </section>;
};