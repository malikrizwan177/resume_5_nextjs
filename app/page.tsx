import { Contact } from "@/components/portfolio/contact";
import { Experience } from "@/components/portfolio/experience";
import { Hero } from "@/components/portfolio/hero";
import { Navbar } from "@/components/portfolio/navbar";
import { Portfolio } from "@/components/portfolio/portfolio";
import { ScrollToTop } from "@/components/portfolio/scroll-to-top";
import { Services } from "@/components/portfolio/services";
import { Skills } from "@/components/portfolio/skills";
import { Testimonials } from "@/components/portfolio/testimonials";
import { getPortfolioContent } from "@/lib/content-service";

export default async function Home() {
  const content = await getPortfolioContent();

  return (
    <div className="min-h-screen text-white">
      <Navbar resumeUrl={content.hero.resumeUrl} />
      <main>
        <Hero hero={content.hero} />
        <Services services={content.services} />
        <Skills skills={content.skills} />
        <Experience experiences={content.experiences} />
        <Portfolio projects={content.projects} />
        <Testimonials testimonials={content.testimonials} />
        <Contact contact={content.contact} />
      </main>
      <ScrollToTop />
    </div>
  );
}
