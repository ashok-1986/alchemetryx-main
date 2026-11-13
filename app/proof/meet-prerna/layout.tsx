import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tattoo artist online booking system",
  description:
    "A tattoo artist's first online booking system. Manual scheduling replaced by an automated client intake pipeline.",
  alternates: {
    canonical: "/proof/meet-prerna",
  },
};

export default function MEETPRERNALayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
