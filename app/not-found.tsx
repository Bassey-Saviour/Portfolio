import type { Metadata } from "next";
import NotFoundView from "@/components/NotFoundView";

export const metadata: Metadata = {
  title: "404 — Route Not Found | Saviour Bassey",
  description: "The requested route could not be found.",
};

export default function NotFound() {
  return <NotFoundView />;
}
