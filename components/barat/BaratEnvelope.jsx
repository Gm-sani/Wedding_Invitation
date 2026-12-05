import { barat } from "@/config/barat";
import InvitationEnvelope from "@/components/shared/InvitationEnvelope";

// Burgundy envelope; velvet curtains part at the end (the original Barat transition, kept).
export default function BaratEnvelope(props) {
  return <InvitationEnvelope event={barat} introLine="You are invited to the Barat" particleColor="201,164,92" curtains {...props} />;
}
