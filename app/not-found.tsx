import { Aurora, Cta, Words } from "@/components/bits";
export default function NotFound() {
  return <section className="relative isolate grid min-h-[80svh] place-content-center overflow-hidden px-6 pt-24 text-center"><Aurora /><Words as="h1" hero className="h1">We could not find that page</Words><p className="lead mx-auto mt-6">The address may have changed. The home page will get you moving again.</p><div className="mt-8"><Cta href="/">Go to the home page</Cta></div></section>;
}
