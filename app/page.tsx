import { Intro } from "@/components/noir/intro";
import { SiteHeader } from "@/components/noir/site-header";
import { Hero } from "@/components/noir/hero";
import { Manifesto } from "@/components/noir/manifesto";
import { SignatureScroll } from "@/components/noir/signature-scroll";
import { Story } from "@/components/noir/story";
import { Menu } from "@/components/noir/menu";
import { Signatures } from "@/components/noir/signatures";
import { Gallery } from "@/components/noir/gallery";
import { Visit } from "@/components/noir/visit";
import { Contact } from "@/components/noir/contact";
import { SiteFooter } from "@/components/noir/site-footer";

export default function Home() {
  return (
    <>
      <Intro />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Manifesto />
        <SignatureScroll />
        <Story />
        <Menu />
        <Signatures />
        <Gallery />
        <Visit />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
