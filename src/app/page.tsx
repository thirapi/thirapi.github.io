import { About } from "@/components/portfolio/about";
import { Education, Experience } from "@/components/portfolio/experience";
import { Overview } from "@/components/portfolio/overview";
import { Separator } from "@/components/portfolio/panel";
import { ProfileHeader } from "@/components/portfolio/profile-header";
import { Projects } from "@/components/portfolio/projects";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { SocialLinks } from "@/components/portfolio/social-links";
import { TechStack } from "@/components/portfolio/tech-stack";

export default function Home() {
  return (
    <div
      id="top"
      className="min-h-screen overflow-x-clip bg-background text-foreground"
    >
      <SiteHeader />

      <main className="px-2">
        <div className="mx-auto max-w-5xl">
          <ProfileHeader />
          <Separator />
          <Overview />
          <Separator />
          <SocialLinks />
          <Separator />
          <About />
          <Separator />
          <TechStack />
          <Separator />
          <Experience />
          <Separator />
          <Education />
          <Separator />
          <Projects />
          <Separator />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
