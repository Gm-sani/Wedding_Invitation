import BaratPage from "@/components/barat/BaratPage";
import { barat } from "@/config/barat";
import { wedding } from "@/config/wedding";
import { publicAudio } from "@/lib/audio";

export const metadata = {
  title: barat.title,
  description: `You are invited to the Barat of ${wedding.couple.short} on ${barat.dateLabel} at ${barat.venue.name}.`,
};

export default function Page() {
  return <BaratPage musicSrc={publicAudio(barat.music)} />;
}
