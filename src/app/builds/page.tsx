import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import ProjectsSection from "@/components/ProjectsSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Built with AI — Tina Brenkus",
  description:
    "Websites built from concept to deployment with Claude Code, Next.js, and Vercel.",
};

export default function BuildsPage() {
  return (
    <>
      <Navigation />
      <main className="pt-[72px]">
        <ProjectsSection />
      </main>
      <Footer />
    </>
  );
}
