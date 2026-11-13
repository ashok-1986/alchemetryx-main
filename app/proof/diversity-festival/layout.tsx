import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Festival stallholder sign-up system",
  description:
    "Stallholder applications land in one place and are acknowledged straight away, so no enquiry slips through the festival team.",
  alternates: {
    canonical: "/proof/diversity-festival",
  },
};

export default function DiversityFestivalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
