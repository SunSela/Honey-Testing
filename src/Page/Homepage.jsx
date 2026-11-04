import HeroSection from "../Components/HeroSection";
import ProductSection from "../Components/Productcard";
import OurBusiness from "../Components/OurBusiness";
import BlogSection from "../Components/BlogsSection";
import ClientSection from "../Components/ClientSection";
import FormMessage from "../Components/FormMessage";

export default function Homepage() {
  return (
    <>
      <HeroSection />
      <ClientSection />
      <ProductSection />
      <OurBusiness />
      <BlogSection />
      <FormMessage />
    </>
  );
}
