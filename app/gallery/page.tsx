import type { Metadata } from "next";
import Link from "next/link";
import { Images } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Gallery | Mehfil by Heima Khan",
};

export default function GalleryPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-5 px-4 text-center">
      <Images className="size-10 text-primary" />
      <h1 className="font-heading text-4xl font-medium sm:text-5xl">
        Coming Soon
      </h1>
      <p className="max-w-md text-muted-foreground">
        A first look inside Mehfil — interior photography will be added
        closer to our August 14, 2026 opening.
      </p>
      <Button variant="outline" nativeButton={false} render={<Link href="/" />}>
        Back to Home
      </Button>
    </div>
  );
}
