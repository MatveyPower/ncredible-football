import { redirect } from "react-router";

export function loader() {
  return redirect("/fantasy.html");
}

export default function Home() {
  return <a href="/fantasy.html">Incredible Football</a>;
}
