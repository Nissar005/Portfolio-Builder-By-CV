import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Folioforge — Resume to portfolio", description: "Turn your resume into a polished professional portfolio." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
