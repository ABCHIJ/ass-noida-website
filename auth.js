import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Announcements from "@/components/Announcements";
import Committee from "@/components/Committee";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import { getPosts, getCommittee, getMedia } from "@/lib/data";

// Always fetch fresh content so admin updates appear immediately.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [posts, members, media] = await Promise.all([
    getPosts(),
    getCommittee(),
    getMedia(),
  ]);

  return (
    <main>
      <Navbar />
      <Hero />
      <Announcements posts={posts} />
      <Committee members={members} />
      <Gallery items={media} />
      <Footer />
    </main>
  );
}
