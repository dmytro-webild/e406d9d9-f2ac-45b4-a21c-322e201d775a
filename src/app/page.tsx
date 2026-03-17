"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroBillboardCarousel from "@/components/sections/hero/HeroBillboardCarousel";
import FeatureCardTwentyOne from "@/components/sections/feature/FeatureCardTwentyOne";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import TeamCardFive from "@/components/sections/team/TeamCardFive";
import PricingCardTwo from "@/components/sections/pricing/PricingCardTwo";
import TestimonialCardFive from "@/components/sections/testimonial/TestimonialCardFive";
import FaqBase from "@/components/sections/faq/FaqBase";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import { Zap, Wrench, Award, Users, Sparkles, Shield, Star, HelpCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="mediumSmall"
      sizing="mediumLargeSizeLargeTitles"
      background="circleGradient"
      cardStyle="inset"
      primaryButtonStyle="flat"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="FastFix Auto"
          navItems={[
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Call Now: (315) 555-0123",            href: "tel:3155550123"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Fast, Affordable Auto Service You Can Trust"
          description="Same-day service from local experts in Watertown. Get back on the road fast with competitive pricing and reliable repairs."
          background={{ variant: "plain" }}
          tag="Local Watertown Expert"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[
            { text: "Call Now: (315) 555-0123", href: "tel:3155550123" },
            { text: "Schedule Appointment", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/mechanic-repairing-engine-part_1170-1695.jpg",              imageAlt: "Professional auto repair service bay"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/black-mechanic-his-manager-working-touchpad-auto-repair-shop_637285-8672.jpg",              imageAlt: "quick oil change service car mechanic"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/mechanic-holding-tire-tire-repair-garage-replacement-winter-summer-tires_146671-18340.jpg",              imageAlt: "tire shop display automotive wheels"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/low-angle-man-working-with-gloves_23-2149714333.jpg",              imageAlt: "brake system maintenance professional service"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/female-mechanic-servicing-car_1170-1201.jpg",              imageAlt: "wheel alignment machine automotive service"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/mechanic-price-list-template-design_742173-28313.jpg",              imageAlt: "vehicle inspection checklist automotive"
            }
          ]}
          ariaLabel="Hero section for FastFix Auto Service"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwentyOne
          title="Our Core Services"
          description="Expert automotive care for all your vehicle needs. Quick turnaround, fair pricing, and professional service every time."
          tag="Complete Service Menu"
          tagIcon={Wrench}
          tagAnimation="slide-up"
          buttons={[
            { text: "Book Your Service", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          accordionItems={[
            {
              id: "oil-change",              title: "Oil Change & Fluid Services",              content: "Keep your engine running smoothly with our quick oil changes, filter replacements, and fluid top-ups. Fast service with premium oils. Starting at $39.99."
            },
            {
              id: "tires",              title: "Tire Sales & Installation",              content: "Quality tires from top brands with professional installation and balancing. Includes rotation and alignment checks. Save up to $90 on tire packages."
            },
            {
              id: "brakes",              title: "Brake Service & Inspection",              content: "Safety first. Brake pad replacement, rotor resurfacing, and complete brake system inspections. Same-day service available."
            },
            {
              id: "alignment",              title: "Wheel Alignment & Balancing",              content: "Extend tire life and improve handling with professional wheel alignment. Computer-guided precision. Free alignment check with tire purchase."
            },
            {
              id: "inspection",              title: "Vehicle Inspection & Diagnostics",              content: "Comprehensive vehicle inspections identify potential issues before they become expensive repairs. Multi-point safety checks and detailed reports."
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/happy-black-mechanic-taking-notes-while-talking-customer-auto-repair-shop_637285-11587.jpg"
          imageAlt="Professional auto repair shop interior"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
          mediaPosition="right"
          ariaLabel="Services section"
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Hundreds of Local Drivers"
          description="Over 1,000+ five-star reviews from satisfied customers in Watertown and surrounding areas. We're the auto shop your neighbors recommend."
          tag="Community Trusted"
          tagIcon={Award}
          tagAnimation="slide-up"
          names={[
            "Local Family Owned",            "Certified Technicians",            "Same-Day Service",            "Lifetime Warranty Available",            "Free Diagnostics",            "Open Saturdays",            "Competitive Pricing"
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
          showCard={true}
          ariaLabel="Trust indicators section"
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardFive
          title="Meet Our Expert Team"
          description="Local automotive professionals with 15+ years of combined experience. Friendly, knowledgeable, and committed to your vehicle's health."
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Expert Technicians"
          tagIcon={Users}
          tagAnimation="slide-up"
          team={[
            {
              id: "mike-johnson",              name: "Mike Johnson",              role: "Lead Technician",              imageSrc: "http://img.b2bpic.net/free-photo/airplane-mechanic_1098-12557.jpg",              imageAlt: "Mike Johnson - Lead Technician"
            },
            {
              id: "sarah-williams",              name: "Sarah Williams",              role: "Service Manager",              imageSrc: "http://img.b2bpic.net/free-photo/stylish-businessman-working-near-car_1157-26082.jpg",              imageAlt: "Sarah Williams - Service Manager"
            },
            {
              id: "david-chen",              name: "David Chen",              role: "Senior Mechanic",              imageSrc: "http://img.b2bpic.net/free-photo/mechanic-holding-tyre_1170-1639.jpg",              imageAlt: "David Chen - Senior Mechanic"
            },
            {
              id: "james-rodriguez",              name: "James Rodriguez",              role: "Tire & Alignment Specialist",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-voter-registration-day_23-2149096757.jpg",              imageAlt: "James Rodriguez - Tire Specialist"
            }
          ]}
          animationType="slide-up"
          ariaLabel="Team members section"
        />
      </div>

      <div id="offers" data-section="offers">
        <PricingCardTwo
          title="Special Offers This Month"
          description="Limited-time deals to save you money on the services you need. Book now and get instant savings."
          tag="Exclusive Deals"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          plans={[
            {
              id: "oil-change-deal",              badge: "Popular",              badgeIcon: Zap,
              price: "$29.99",              subtitle: "Regular Oil Change Special",              buttons: [
                { text: "Get This Deal", href: "#contact" }
              ],
              features: [
                "Oil and filter replacement",                "Fluid top-ups included",                "Free safety check"
              ]
            },
            {
              id: "tire-deal",              badge: "Best Value",              badgeIcon: Sparkles,
              price: "Save $90",              subtitle: "Tire Package Deal",              buttons: [
                { text: "Learn More", href: "#contact" }
              ],
              features: [
                "4 quality tires",                "Professional installation",                "Wheel balancing included",                "Free alignment check"
              ]
            },
            {
              id: "brake-deal",              badge: "Safety First",              badgeIcon: Shield,
              price: "Starting $99",              subtitle: "Brake Service Special",              buttons: [
                { text: "Schedule Service", href: "#contact" }
              ],
              features: [
                "Brake pad replacement",                "Rotor inspection",                "Complete system check",                "Warranty on service"
              ]
            }
          ]}
          carouselMode="buttons"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          ariaLabel="Special offers section"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="What Our Customers Say"
          description="Real reviews from real customers in Watertown. See why we're the trusted choice for local auto service."
          tag="Customer Reviews"
          tagIcon={Star}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "review-1",              name: "Jennifer Martinez",              date: "2 weeks ago",              title: "Outstanding Service!",              quote: "FastFix saved me $200 on brake service compared to the dealership. Professional, friendly, and fast. Will definitely return!",              tag: "Brake Service",              avatarSrc: "http://img.b2bpic.net/free-photo/business-lady-looking-copyspace-with-interest_1262-2957.jpg",              avatarAlt: "Jennifer Martinez"
            },
            {
              id: "review-2",              name: "Robert Thompson",              date: "1 month ago",              title: "Same-Day Oil Change",              quote: "Got my oil change done in under 30 minutes. Great prices and the team really knows their stuff. Highly recommend!",              tag: "Oil Change",              avatarSrc: "http://img.b2bpic.net/free-photo/confident-office-employers-thumbing-up-smiling-two-happy-professional-businesswomen-standing-together-posing-meeting-room-teamwork-business-cooperation-concept_74855-6924.jpg",              avatarAlt: "Robert Thompson"
            },
            {
              id: "review-3",              name: "Michelle Davis",              date: "3 weeks ago",              title: "Tire Deal was Amazing",              quote: "Couldn't believe the tire package price. They threw in a free alignment check too. Local business that actually cares!",              tag: "Tire Service",              avatarSrc: "http://img.b2bpic.net/free-photo/i-like-that-good-job-happy-young-dark-skinned-female-wearing-casual-long-sleeved-t-shirt-making-thumbs-up-sign-smiling-cheerfully-showing-her-support-respect-someone-body-language_273609-1258.jpg",              avatarAlt: "Michelle Davis"
            },
            {
              id: "review-4",              name: "David Johnson",              date: "1 week ago",              title: "Trustworthy & Honest",              quote: "They diagnosed my issue quickly and didn't try to sell me unnecessary repairs. That's rare these days. Very grateful!",              tag: "Diagnostics",              avatarSrc: "http://img.b2bpic.net/free-photo/expressive-woman-is-posing-house_344912-161.jpg",              avatarAlt: "David Johnson"
            },
            {
              id: "review-5",              name: "Sarah Wilson",              date: "10 days ago",              title: "Local Experts",              quote: "Been going to FastFix for 2 years now. Never had a bad experience. My go-to auto shop in Watertown!",              tag: "Regular Customer",              avatarSrc: "http://img.b2bpic.net/free-photo/beautiful-african-american-woman-cafe_273609-5350.jpg",              avatarAlt: "Sarah Wilson"
            },
            {
              id: "review-6",              name: "Tom Peterson",              date: "5 days ago",              title: "Excellent Value",              quote: "Fair pricing, skilled mechanics, and genuine customer care. This is what local service should be. 5 stars!",              tag: "Wheel Alignment",              avatarSrc: "http://img.b2bpic.net/free-photo/close-up-smiling-female-face-looking-camera_1262-2974.jpg",              avatarAlt: "Tom Peterson"
            }
          ]}
          ariaLabel="Customer testimonials section"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Quick answers to common questions about our services, pricing, and scheduling."
          tag="Quick Answers"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          faqs={[
            {
              id: "faq-1",              title: "Do you offer same-day service?",              content: "Yes! Most services including oil changes, tire rotations, and inspections can be completed same-day. Call ahead to schedule your appointment and we'll work to fit you in quickly."
            },
            {
              id: "faq-2",              title: "What are your hours and do you work weekends?",              content: "We're open Monday-Friday 7am-6pm, and Saturdays 8am-4pm. Closed Sundays. Call (315) 555-0123 or visit our location on Main Street in Watertown."
            },
            {
              id: "faq-3",              title: "Do you offer warranties on your work?",              content: "Yes. We provide a 12-month/12,000-mile warranty on most services. Ask about extended warranty options when you schedule your service."
            },
            {
              id: "faq-4",              title: "How much do your services cost?",              content: "Oil changes start at $29.99, tire packages from $199, and brake service from $99. Call for a free quote based on your vehicle and needs."
            },
            {
              id: "faq-5",              title: "Can I book an appointment online?",              content: "Use our scheduling form below or call us at (315) 555-0123. You can also text your preferred date/time and we'll confirm availability."
            },
            {
              id: "faq-6",              title: "Do you accept all vehicle makes and models?",              content: "We service all domestic and foreign vehicles including cars, trucks, SUVs, and vans. If you have a specialty vehicle, just call to confirm."
            }
          ]}
          faqsAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          showCard={true}
          animationType="smooth"
          ariaLabel="FAQ section"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Schedule Your Service Today"
          description="Quick, easy appointment booking. Fill out the form and we'll confirm your service time within 1 hour. Or call (315) 555-0123 for immediate scheduling."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "phone", type: "tel", placeholder: "(315) 555-0000", required: true },
            { name: "email", type: "email", placeholder: "Your Email", required: true },
            { name: "service", type: "text", placeholder: "Service Needed (Oil Change, Tires, Brakes, etc.)", required: true },
            { name: "vehicle", type: "text", placeholder: "Vehicle Year/Make/Model", required: false }
          ]}
          textarea={{
            name: "message",            placeholder: "Additional details or preferred time",            rows: 4,
            required: false
          }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/two-auto-mechanics-cooperating-while-repairing-tire-customer-s-car-auto-repair-shop_637285-4255.jpg"
          imageAlt="modern auto service center contact location"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Book Appointment"
          ariaLabel="Contact and appointment form"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="FastFix Auto Service"
          columns={[
            {
              title: "Quick Links",              items: [
                { label: "Services", href: "#services" },
                { label: "About Us", href: "#about" },
                { label: "Offers", href: "#offers" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Hours",              items: [
                { label: "Monday - Friday: 7am - 6pm", href: "#" },
                { label: "Saturday: 8am - 4pm", href: "#" },
                { label: "Sunday: Closed", href: "#" },
                { label: "Call: (315) 555-0123", href: "tel:3155550123" }
              ]
            },
            {
              title: "Location",              items: [
                { label: "123 Main Street", href: "#" },
                { label: "Watertown, NY 13601", href: "#" },
                { label: "Get Directions", href: "https://maps.google.com/?q=Watertown+NY" },
                { label: "Email: info@fastfixauto.com", href: "mailto:info@fastfixauto.com" }
              ]
            }
          ]}
          copyrightText="© 2025 FastFix Auto Service | Watertown, NY | All Rights Reserved"
          ariaLabel="Site footer"
        />
      </div>
    </ThemeProvider>
  );
}
