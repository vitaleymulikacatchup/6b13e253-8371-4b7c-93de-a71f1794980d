"use client";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import HeroBillboard from "@/components/sections/hero/HeroBillboard";
import SplitAbout from "@/components/sections/about/SplitAbout";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import FooterBase from "@/components/sections/footer/FooterBase";
import { Lightbulb, Star, Shield } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="medium"
      background="circleGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple 
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Webild"
        />
      </div>
      
      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Welcome to Our Platform"
          description="Create beautiful, responsive web experiences with our comprehensive component library"
          tag="New Release"
          tagIcon={Star}
          imageSrc="/placeholders/placeholder1.webp"
          imageAlt="Hero showcase"
          buttons={[
            { text: "Get Started", href: "https://webild.io" },
            { text: "Learn More", href: "about" }
          ]}
        />
      </div>
      
      <div id="about" data-section="about">
        <SplitAbout
          title="About Our Platform"
          description="We create innovative solutions that help businesses build better digital experiences"
          tag="Our Mission"
          tagIcon={Lightbulb}
          textboxLayout="default"
          bulletPoints={[
            {
              title: "Innovation First",
              description: "We push the boundaries of what's possible with modern web technology",
              icon: Lightbulb
            },
            {
              title: "Quality Focused",
              description: "Every component is crafted with attention to detail and best practices",
              icon: Shield
            }
          ]}
          imageSrc="/placeholders/placeholder1.webp"
          imageAlt="About us"
          buttons={[
            { text: "Learn More", href: "#" }
          ]}
        />
      </div>
      
      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Newsletter"
          tagIcon={Star}
          title="Stay Updated"
          description="Subscribe to our newsletter for the latest updates and exclusive content delivered to your inbox"
          inputPlaceholder="Enter your email"
          buttonText="Sign Up"
          termsText="By clicking Sign Up you're confirming that you agree with our Terms and Conditions."
          onSubmit={(email) => console.log("Email submitted:", email)}
        />
      </div>
      
      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Product",
              items: [
                { label: "Features", href: "features" },
                { label: "Pricing", href: "pricing" },
                { label: "Documentation", href: "docs" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About", href: "about" },
                { label: "Contact", href: "contact" },
                { label: "Careers", href: "careers" }
              ]
            }
          ]}
          logoText="Webild"
          copyrightText="© 2025 | Webild"
          onPrivacyClick={() => console.log("Privacy clicked")}
        />
      </div>
    </ThemeProvider>
  );
}