"use client"; // Error components must be Client Components

import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Error({ error, reset }) {
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-4">
      <Image
        src="/assets/errors/error.png"
        alt="404"
        width={160}
        height={160}
      />
      <p className="text-fluid-4xl font-bold text-primary">Oops! Error</p>
      <p className="text-fluid-lg w-1/2 text-center">
        Oops! something went wrong, please try again
      </p>
      <Button
        className="text-lg bg-primary hover:bg-primary/90 text-white"
        onClick={
          // Attempt to recover by trying to re-render the segment
          () => reset()
        }
      >
        Try again
      </Button>
    </div>
  );
}
