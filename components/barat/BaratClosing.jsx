import { wedding } from "@/config/wedding";
import Petals from "@/components/shared/Petals";
import { OrnamentDivider } from "@/components/shared/DecorativeElements";

export default function BaratClosing() {
  return (
    <section className="br-section br-closing" aria-label="Closing">
      <Petals count={8} />
      <OrnamentDivider />
      <p className="br-closing__text">{wedding.thanks}</p>
      <p className="br-closing__text">We look forward to celebrating with you.</p>
    </section>
  );
}
