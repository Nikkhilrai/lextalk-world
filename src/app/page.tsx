import { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeaturedIn } from "@/components/FeaturedIn";
import { EventsList } from "@/components/EventsList";
import { SupportingAssociations } from "@/components/SupportingAssociations";
import { Testimonials } from "@/components/Testimonials";
import { MediaPartners } from "@/components/MediaPartners";
import { AdvisoryBoard } from "@/components/AdvisoryBoard";
import { WhoShouldJoin } from "@/components/WhoShouldJoin";
import { FAQ } from "@/components/FAQ";
import { StayUpdated } from "@/components/StayUpdated";
import { Footer } from "@/components/Footer";
import { SINGAPORE_2027_VENUE } from "@/lib/singapore-2027";


const HOME_TITLE = "LexTalk World | Legal Tech & AI Law Conferences and Legal Honor Global Awards";
const HOME_DESCRIPTION =
  `LexTalk World legal conferences and awards. Join Mumbai on 8 December 2026 or APAC Singapore on 4 February 2027 at ${SINGAPORE_2027_VENUE}.`;

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://lextalkworld.in",
    siteName: "LexTalk World",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [{ url: "/og/default.jpg", width: 1200, height: 630, alt: "LexTalk World" }],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/og/default.jpg"],
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <Hero />
      <FeaturedIn />
      <EventsList />
      <AdvisoryBoard />
      <WhoShouldJoin />
      <SupportingAssociations />
      <Testimonials />
      <MediaPartners />
      <FAQ />
      <StayUpdated />
      <Footer />
    </main>
  );
}
