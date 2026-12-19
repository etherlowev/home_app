import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Информация о компании обслуживающей лифты ",
  description: "",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
