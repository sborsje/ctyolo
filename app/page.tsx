import { Opening } from "@/components/ctyolo/opening";
import { Manifesto } from "@/components/ctyolo/manifesto";
import { Creed } from "@/components/ctyolo/creed";
import { ToolkitLinks } from "@/components/ctyolo/toolkit-links";

export default function Home() {
  return (
    <>
      <Opening />
      <Manifesto />
      <Creed />
      <ToolkitLinks />
    </>
  );
}
