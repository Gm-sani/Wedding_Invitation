import { wedding } from "@/config/wedding";
import { OrnamentDivider } from "@/components/shared/DecorativeElements";

export default function MehndiClosing() {
  return (
    <section className="me-section me-closing" aria-label="Closing">
      <OrnamentDivider />
      <p className="me-closing__text">{wedding.thanks}</p>
      <p className="me-closing__text">We look forward to celebrating with you.</p>
    </section>
  );
}
