"use client";

import Image from "next/image";
import "./globals.css";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
export default function NotFound() {
  const navigate = useRouter();
  return (
    <html lang="en">
      <body>
        <main
          style={{
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            justifyContent: "center",
            alignItems: "center",
            margin: "0 auto",
          }}
        >
          <Image
            src="/assets/errors/page-404.png"
            alt="404"
            width={160}
            height={160}
          />
          <p className="text-primary text-fluid-6xl font-bold">
            Page Not Found
          </p>
          <p className="text-fluid-lg" style={{ fontSize: 18 }}>
            We’re sorry, the page you requested could not be found.
          </p>
          <Button
            className="bg-primary hover:bg-primary/90"
            onClick={() => navigate.push("/")}
          >
            GO HOME
          </Button>
        </main>
      </body>
    </html>
  );
}
