import { Inter } from "next/font/google";
import "./globals.css";
import Provider from "@/components/Provider";
import { ThemeProvider } from "@/components/ThemeContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title:
    "M Harshavardhan Reddy – Full Stack Web Developer | MERN & JavaScript Developer",
  description:
    "M Harshavardhan Reddy is a Full Stack Web Developer from Buxar, Bihar, and a 2024 Computer Science graduate from Gyan Ganga Institute of Technology and Sciences, Jabalpur. He builds fast, clean, and responsive web apps using React, Node.js, Express, MongoDB, NestJS, and TypeScript.",
  keywords: [
    "M Harshavardhan Reddy",
    "Harshavardhan Reddy",
    "M Harshavardhan Reddy web developer",
    "M Harshavardhan Reddy full stack developer",
    "M Harshavardhan Reddy MERN developer",
    "M Harshavardhan Reddy NestJS",
    "M Harshavardhan Reddy JavaScript",
    "M Harshavardhan Reddy Jabalpur",
    "M Harshavardhan Reddy Buxar",
    "M Harshavardhan Reddy portfolio",
    "Full Stack Developer India",
    "MERN Stack Developer Bihar",
    "JavaScript Developer India",
    "React Node Developer",
  ],
  authors: [
    { name: "M Harshavardhan Reddy" },
    { name: "M Harshavardhan Reddy", url: "https://theavnishkumar.in" },
  ],
  creator: "M Harshavardhan Reddy",
  publisher: "M Harshavardhan Reddy",
  category: "Technology",
  metadataBase: new URL("https://theavnishkumar.in"),
  formatDetection: {
    email: true,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "M Harshavardhan Reddy – Full Stack Developer | React, Node, MongoDB",
    description:
      "Explore the portfolio of M Harshavardhan Reddy, a Full Stack Developer skilled in MERN stack, TypeScript, Java, and more. Based in Bihar, India – building modern web apps with React, Node.js, and MongoDB.",
    url: "https://theavnsihkumar.in",
    siteName: "M Harshavardhan Reddy",
    images: [
      {
        url: "/avnishkumar/avnish.jpg",
        width: 600,
        height: 600,
      },
      {
        url: "/avnishkumar/avnishkumar.jpg",
        width: 500,
        height: 600,
      },
      // {
      //   url: 'https://nextjs.org/og-alt.png', // Must be an absolute URL
      //   width: 1800,
      //   height: 1600,
      //   alt: 'My custom alt',
      // },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/shortcut-icon.png",
    apple: "/apple-icon.png",
  },
  twitter: {
    card: "summary_large_image",
    title: "M Harshavardhan Reddy – Full Stack Developer | React & Node.js",
    description:
      "M Harshavardhan Reddy is a Full Stack Web Developer from Bihar, India. Skilled in JavaScript, React, Node.js, MongoDB, NestJS, and more. Visit portfolio to know more.",
    siteId: "",
    creator: "@theavnishkumar",
    creatorId: "@theavnishkumar",
    images: ["/avnishkumar/avnishkumar.jpg"],
  },
  verification: {
    google: "google",
    yandex: "yandex",
    yahoo: "yahoo",
    // other: {
    //   me: ['my-email', 'my-link'],
    // },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-white dark:bg-gray-900 bg-small dark:bg-none bg-fixed bg-cover bg-center h-screen text-gray-800 dark:text-gray-200 transition-colors duration-300`}
      >
        <ThemeProvider>
          <Provider>{children}</Provider>
        </ThemeProvider>
      </body>
    </html>
  );
}
