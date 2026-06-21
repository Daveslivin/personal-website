import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import HowIWork from "@/components/sections/HowIWork";
import FeaturedWork from "@/components/sections/FeaturedWork";
import BookMeeting from "@/components/sections/BookMeeting";
import ContactForm from "@/components/sections/ContactForm";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <HowIWork />
      <FeaturedWork />
      <BookMeeting />
      <ContactForm />
    </>
  );
}
