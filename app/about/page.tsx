import type { Metadata } from "next";
import Link from "next/link";
import { BookHeart } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Our Story | Mehfil by Heima Khan",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-5 px-4 text-center">
      <BookHeart className="size-10 text-primary" />
      <h1 className="font-heading text-4xl font-medium sm:text-5xl">
        Coming Soon
      </h1>
      <p className="max-w-md text-muted-foreground">
        The story of Heima Khan and the Mehfil journey — from Canada to
        Karachi. We&apos;re still writing this page.
      </p>
      <Button variant="outline" nativeButton={false} render={<Link href="/" />}>
        Back to Home
      </Button>
    </div>
  );
}
