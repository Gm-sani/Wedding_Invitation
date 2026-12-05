import { mehndi } from "@/config/mehndi";
import InvitationEnvelope from "@/components/shared/InvitationEnvelope";

export default function MehndiEnvelope(props) {
  return <InvitationEnvelope event={mehndi} introLine="You are invited to the Mehndi" particleColor="233,162,59" {...props} />;
}
