import Image from "next/image";
import Link from "next/link";
import {
  AtSign,
  MapPin,
  Music4,
  PartyPopper,
  UtensilsCrossed,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Hero } from "@/components/site/hero";
import { JaaliDivider } from "@/components/site/jaali-divider";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { DishCard } from "@/components/site/dish-card";
import { menuItems } from "@/lib/data/menu-items";

const EXPERIENCES = [
  {
    icon: UtensilsCrossed,
    title: "Fine Dining",
    description:
      "Elegant Pakistani and Continental plates crafted for a rooftop evening — refined without losing warmth.",
    imageUrl:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop",
  },
  {
    icon: Music4,
    title: "Rooftop Lounge & Live Music",
    description:
      "String lights, live sets, and easy conversation — Mehfil's lounge side for casual evenings and match nights alike.",
    imageUrl:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1200&auto=format&fit=crop",
  },
  {
    icon: PartyPopper,
    title: "Banquet & Private Events",
    description:
      "Weddings, corporate galas, and celebrations hosted in true mehfil style — a gathering worth remembering.",
    imageUrl:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1200&auto=format&fit=crop",
  },
];

const SIGNATURE_IDS = [
  "reshmi-seekh-kebab",
  "karachi-biryani",
  "continental-grill-platter",
  "virgin-mojito",
];

export default function Home() {
  const signatureDishes = menuItems.filter((item) =>
    SIGNATURE_IDS.includes(item.id)
  );

  return (
    <div>
      <Hero />

      {/* Founder strip */}
      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-primary">
            The Mehfil Story
          </p>
          <h2 className="mt-3 font-heading text-3xl font-medium sm:text-4xl">
            From Canada to Karachi
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Founder Heima Khan brings her journey from Canada back home to
            Karachi with Mehfil — a rooftop gathering built on the idea that
            fine dining, live music, and celebration belong in the same
            room. It&apos;s a homecoming told through hospitality, where
            royal elegance meets everyday warmth.
          </p>
        </Reveal>
      </section>

      <JaaliDivider />

      {/* Experience showcase */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">
            The Experience
          </p>
          <h2 className="mt-3 font-heading text-3xl font-medium sm:text-4xl">
            Three Ways to Gather
          </h2>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
          {EXPERIENCES.map((exp) => (
            <RevealItem key={exp.title}>
              <Card className="gold-glow-hover h-full overflow-hidden border-primary/15 py-0 ring-primary/10">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={exp.imageUrl}
                    alt={exp.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
                  <exp.icon className="absolute bottom-3 left-3 size-6 text-primary" />
                </div>
                <CardHeader className="pt-4">
                  <CardTitle className="text-xl">{exp.title}</CardTitle>
                </CardHeader>
                <CardContent className="pb-5 text-sm text-muted-foreground">
                  {exp.description}
                </CardContent>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Signature offerings preview */}
      <section className="bg-card/30 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-primary">
              Signature Offerings
            </p>
            <h2 className="mt-3 font-heading text-3xl font-medium sm:text-4xl">
              A Preview of the Table
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Menu preview — full menu launching August 14. Prices and dishes
              subject to change.
            </p>
          </Reveal>

          <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {signatureDishes.map((dish) => (
              <RevealItem key={dish.id}>
                <DishCard item={dish} />
              </RevealItem>
            ))}
          </RevealGroup>

          <div className="mt-10 text-center">
            <Button variant="outline" size="lg" nativeButton={false} render={<Link href="/menu" />}>
              View Full Menu
            </Button>
          </div>
        </div>
      </section>

      <JaaliDivider />

      {/* Social proof strip */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="flex flex-wrap items-center justify-center gap-4">
          <Badge
            variant="outline"
            className="h-auto gap-2 border-primary/30 px-4 py-2 text-sm"
          >
            <AtSign className="size-4" />
            <a
              href="https://instagram.com/mehfiloffical"
              target="_blank"
              rel="noopener noreferrer"
            >
              @mehfiloffical
            </a>
          </Badge>
          <Badge className="h-auto gap-2 px-4 py-2 text-sm">
            Opening August 14, 2026
          </Badge>
          <Badge
            variant="outline"
            className="h-auto gap-2 border-primary/30 px-4 py-2 text-sm"
          >
            <MapPin className="size-4" />
            PECHS, Karachi
          </Badge>
        </Reveal>
      </section>
    </div>
  );
}
