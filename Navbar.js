import "./globals.css";

export const metadata = {
  title: "Asam Sahitya Sabha, Noida Branch",
  description:
    "Official website of the Asam Sahitya Sabha, Noida Branch — announcements, committee, and photo gallery. Registered under the SR Act 1860.",
  icons: { icon: "/logo.png" },
  openGraph: {
    title: "Asam Sahitya Sabha, Noida Branch",
    description:
      "Promoting Assamese language, literature and culture in Noida and the NCR.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
