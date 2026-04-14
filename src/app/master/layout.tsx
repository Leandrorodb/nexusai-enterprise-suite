import { MasterLayout } from "@/components/layout/MasterLayout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <MasterLayout>{children}</MasterLayout>;
}
