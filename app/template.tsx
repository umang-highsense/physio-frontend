import { ScrollFx } from "@/components/Motion";

/** Re-mounts on every navigation: plays the page change and starts that page's scroll animations. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <><div className="curtain" aria-hidden="true" />{children}<ScrollFx /></>;
}
