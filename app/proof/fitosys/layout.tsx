import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fitness coach admin, automated",
  description:
    "Fitosys automates check-ins and renewal chasing for independent coaches in India, and takes no commission on what a coach earns.",
  alternates: {
    canonical: "/proof/fitosys",
  },
};

export default function FitosysLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
