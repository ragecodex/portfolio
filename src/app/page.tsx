import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Languages from "@/components/sections/Languages";
import Technologies from "@/components/sections/Technologies";
import Projects from "@/components/sections/Projects";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

import { getProfilePageSchema } from "./seo";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getProfilePageSchema()).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
      <Header />
      <main className="min-h-screen">
        <About />
        <Projects />
        <Experience />
        <Technologies />
        <Education />
        <Languages />
      </main>
      <Footer />
    </>
  );
}
