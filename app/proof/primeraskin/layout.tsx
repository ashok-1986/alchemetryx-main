import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skin clinic consultation booking pipeline",
  description:
    "A skin clinic moved from manual back-and-forth to zero-touch consultation booking, so the founder can focus on growth.",
  alternates: {
    canonical: "/proof/primeraskin",
  },
};

export default function PRIMERASKINLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
