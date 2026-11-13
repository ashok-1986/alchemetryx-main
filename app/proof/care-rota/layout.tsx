import type { Metadata } from "next";
import { CARE_ROTA } from "@/content/case-studies";

export const metadata: Metadata = {
  title: "Care home rota: spreadsheet to system",
  description: CARE_ROTA.standfirst,
  alternates: {
    canonical: "/proof/care-rota",
  },
};

export default function CareRotaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
