"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeLargeTitles"
        background="noiseDiagonalGradient"
        cardStyle="layered-gradient"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Brands",
          id: "social-proof",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Essence Aura"
      button={{
        text: "Buy Now",
        href: "#products",
      }}
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboard
      background={{
        variant: "sparkles-gradient",
      }}
      title="Unleash Your Signature Scent"
      description="Discover an exquisite collection of trending luxury perfumes. Each bottle a journey, every spray an experience."
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-vector/perfume-bottle-olive-green-silk-fabric-folded_107791-468.jpg"
      imageAlt="Luxurious perfume bottle on a dark background"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "perfume-gold",
          name: "Golden Bloom",
          price: "$120.00",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-valentines-day-present-fragnance-dark-surface-color-marriage-couple-gift-feeling-woman-love_140725-108987.jpg",
          imageAlt: "Golden Bloom perfume bottle",
        },
        {
          id: "perfume-noir",
          name: "Velvet Noir",
          price: "$150.00",
          imageSrc: "http://img.b2bpic.net/free-vector/luxury-brand-label_1017-1854.jpg",
          imageAlt: "Velvet Noir perfume bottle",
        },
        {
          id: "perfume-essence",
          name: "Timeless Essence",
          price: "$95.00",
          imageSrc: "http://img.b2bpic.net/free-photo/picture-elegant-young-fashion-man_158595-526.jpg",
          imageAlt: "Timeless Essence perfume bottle",
        },
        {
          id: "perfume-aura",
          name: "Mystic Aura",
          price: "$135.00",
          imageSrc: "http://img.b2bpic.net/free-photo/natural-abstract-background-with-crystal-dew-drops-spider-web-sunlight_169016-14226.jpg",
          imageAlt: "Mystic Aura perfume bottle",
        },
      ]}
      title="Our Signature Collection"
      description="Explore the finest fragrances, meticulously curated for elegance and allure. Find your perfect match."
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Crafting Olfactory Masterpieces"
      buttons={[
        {
          text: "Discover Our Craft",
          href: "#products",
        },
      ]}
      description="At Essence Aura, we believe in the power of scent to transform and inspire. Our passion lies in sourcing the most exquisite ingredients to create perfumes that tell a story, evoke emotion, and leave an unforgettable impression. Each fragrance is a testament to artistry and luxury."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Isabella Chen",
          role: "Fashion Designer",
          company: "Chic Threads",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-natural-pretty-woman-with-curly-hairstyle_285396-4322.jpg",
        },
        {
          id: "2",
          name: "Marcus Thorne",
          role: "Luxury Brand Consultant",
          company: "Elysium Group",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-employee-happy-be-back-work_23-2148727616.jpg",
        },
        {
          id: "3",
          name: "Sophia Rodriguez",
          role: "Beauty Editor",
          company: "Glow Magazine",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/nervous-hesitant-attractive-worried-blond-woman-cringing-frowning-clench-teeth-pointing-seek_1258-134470.jpg",
        },
        {
          id: "4",
          name: "Julian Vance",
          role: "Entrepreneur",
          company: "Innovate Ventures",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-fashionable-well-dressed-man-with-beard-posing-outdoors_1328-3267.jpg",
        },
      ]}
      title="What Our Clients Say"
      description="Hear from those who have embraced their signature scent with Essence Aura. Their experiences, their stories, their glowing reviews."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      logos={[
        {
          src: "http://img.b2bpic.net/free-vector/logo-templates-collection_1142-471.jpg",
          alt: "Luxury Brand Logo 1",
        },
        {
          src: "http://img.b2bpic.net/free-vector/elegant-minimalist-luxury-fashion-blog-logo-template_742173-17128.jpg",
          alt: "Beauty Company Logo 2",
        },
        {
          src: "http://img.b2bpic.net/free-vector/set-flat-design-e-commerce-logos_23-2148944186.jpg",
          alt: "Fragrance Retailer Logo 3",
        },
        {
          src: "http://img.b2bpic.net/free-vector/geometric-hotel-logos-vintage-style_23-2147534191.jpg",
          alt: "Fashion House Logo 4",
        },
        {
          src: "http://img.b2bpic.net/free-vector/nutrition-logo-design-template_742173-29615.jpg",
          alt: "Luxury Lifestyle Logo 5",
        },
        {
          src: "http://img.b2bpic.net/free-vector/elegant-pack-vintage-logo-templates_23-2147846138.jpg",
          alt: "Design Atelier Logo 6",
        },
        {
          src: "http://img.b2bpic.net/free-vector/wedding-logo-template-design_23-2150206294.jpg",
          alt: "Art Gallery Logo 7",
        },
      ]}
      title="Trusted by Leading Names"
      description="Our exquisite fragrances are celebrated and favored by top stylists, luxury retailers, and discerning connoisseurs worldwide."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Connect With Essence Aura"
      description="Have a question about our scents or need assistance with your order? Reach out to us, and our dedicated team will be delighted to help."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 5,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/abstract-wallpaper-background-design-dark-design_53876-133385.jpg"
      imageAlt="Luxurious gold patterns on a dark background"
      mediaAnimation="slide-up"
      buttonText="Send Message"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "Home",
              href: "#home",
            },
            {
              label: "Products",
              href: "#products",
            },
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#",
            },
            {
              label: "Shipping",
              href: "#",
            },
            {
              label: "Returns",
              href: "#",
            },
            {
              label: "Account",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
            {
              label: "Disclaimer",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Essence Aura. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
