import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Project } from "@/components/project";
import { Year } from "@/components/year";
import { Why } from "@/components/why";
import { Workshops } from "@/components/workshops";
import { Participate, Contact } from "@/components/contact";
import { Gallery } from "@/components/gallery";
import { Support } from "@/components/support";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Project />
        <Year />
        <Why />
        <Workshops />
        <Participate />
        <Gallery />
        <Support />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
