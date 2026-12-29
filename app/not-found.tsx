import Link from "next/link";
export default function NotFound() {
  return <section className="wrap top"><h1>This page has moved.</h1><p className="lead">Or it never existed. The home page will get you going again.</p><Link className="btn" href="/">Go home</Link></section>;
}
