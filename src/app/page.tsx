import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedCollection from "@/components/FeaturedCollection";
import BrandStory from "@/components/BrandStory";
import NewArrivals from "@/components/NewArrivals";
import Lookbook from "@/components/Lookbook";
import FeaturedProducts from "@/components/FeaturedProducts";
import Journal from "@/components/Journal";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Editorial Luxury Header Navigation */}
      <Navbar />

      {/* Main Narrative Structure */}
      <main className="w-full flex flex-col">
        {/* Cinematic Hero Segment */}
        <Hero />

        {/* Highlighted Core Collection Grid */}
        <FeaturedCollection />

        {/* House Philosophy / Manifesto */}
        <BrandStory />

        {/* Product Editions Showcase & Quick Drawer */}
        <NewArrivals />

        {/* Parallax Narrative Lookbook */}
        <Lookbook />

        {/* High-conversion Signature Feature */}
        <FeaturedProducts />

        {/* Magazine Journal Articles */}
        <Journal />

        {/* Correspondence Register */}
        <Newsletter />
      </main>

      {/* Clean Luxury Footer */}
      <Footer />
    </>
  );
}
