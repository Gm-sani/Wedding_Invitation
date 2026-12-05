import MehndiPage from "@/components/mehndi/MehndiPage";
import { wedding } from "@/config/wedding";
import { mehndi } from "@/config/mehndi";
import { publicAudio } from "@/lib/audio";

export const metadata = {
  title: "Mehndi",
  description: `You are invited to the Mehndi (Rasm-e-Hina) of ${wedding.couple.short}. Open the invitation for the date, time and venue.`,
};

export default function Page() {
  return <MehndiPage musicSrc={publicAudio(mehndi.music)} />;
}
