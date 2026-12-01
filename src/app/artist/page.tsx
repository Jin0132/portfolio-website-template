import { Contact } from "@/components/sections/Contact";
import { Discography } from "@/components/sections/Discography";
import { Hero } from "@/components/sections/Hero";
import { Media } from "@/components/sections/Media";
import { News } from "@/components/sections/News";
import { Profile } from "@/components/sections/Profile";
import { Schedule } from "@/components/sections/Schedule";

export default function ArtistPage() {
  return (
    <main className="flex-1">
      <Hero />
      <Profile />
      <News />
      <Schedule />
      {/* オプション。使わない案件ではこの行をコメントアウト */}
      <Discography />
      <Media />
      <Contact />
    </main>
  );
}
