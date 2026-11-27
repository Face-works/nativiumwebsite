import "./globals.css";

export const metadata = {
  title: "Nativium | Faceworks",
  description: "A degoogled Chromium browser styled around native desktop controls.",
  icons: { icon: { url: "/face.png", type: "image/png" } },
};

export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
