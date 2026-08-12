"use client";

import Image from "next/image";
import { CheckCircle2, Send, Users } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { JaaliDivider } from "@/components/site/jaali-divider";
import { eventPackages } from "@/lib/data/event-packages";
import {
  useEventInquiryStore,
  type EventType,
} from "@/lib/store/event-inquiry-store";

const EVENT_TYPES: EventType[] = [
  "Wedding",
  "Corporate Event",
  "Private Party",
  "Birthday Celebration",
  "Other",
];

export default function EventsPage() {
  const { form, isConfirmed, referenceCode, setField, submitInquiry, resetInquiry } =
    useEventInquiryStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.eventType || !form.date || !form.guestCount || !form.name || !form.phone) {
      toast.error("Please fill in all required fields.");
      return;
    }
    submitInquiry();
  };

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2000&auto=format&fit=crop"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
        </div>

        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">
              Banquet &amp; Events
            </p>
            <h1 className="mt-3 font-heading text-4xl font-medium sm:text-5xl">
              Every Gathering is a Mehfil
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              From weddings to corporate galas, birthdays to private
              parties — Mehfil brings its rooftop ambiance, kitchen, and
              hospitality to your celebration. Every event is treated as
              its own gathering, styled and staged around you.
            </p>
          </Reveal>
        </div>
      </section>

      <JaaliDivider />

      {/* Package tiers */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-medium sm:text-4xl">
            Event Packages
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Pricing is confirmed per event based on menu, guest count, and
            production needs — get a custom quote for your date.
          </p>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
          {eventPackages.map((pkg) => (
            <RevealItem key={pkg.id}>
              <Card className="gold-glow-hover flex h-full flex-col overflow-hidden border-primary/15 py-0 ring-primary/10">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={pkg.imageUrl}
                    alt={pkg.name}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
                  <Badge className="absolute right-3 top-3 gap-1">
                    <Users className="size-3" />
                    {pkg.guestRange}
                  </Badge>
                </div>
                <CardHeader className="pt-4">
                  <CardTitle className="text-xl">{pkg.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 text-sm text-muted-foreground">
                  <p>{pkg.description}</p>
                  <ul className="mt-4 space-y-1.5">
                    {pkg.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-primary" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="border-t-0 bg-transparent pb-5">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setField("packageId", pkg.id);
                      document
                        .getElementById("inquiry-form")
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                  >
                    Get a Custom Quote
                  </Button>
                </CardFooter>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Inquiry form */}
      <section id="inquiry-form" className="bg-card/30 py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <Reveal className="text-center">
            <h2 className="font-heading text-3xl font-medium sm:text-4xl">
              Event Inquiry
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Share a few details and our events team will follow up with
              availability and a custom quote.
            </p>
          </Reveal>

          <div className="mt-10">
            {isConfirmed ? (
              <Reveal>
                <Card className="gold-glow border-primary/30 text-center">
                  <CardContent className="flex flex-col items-center gap-4 py-10">
                    <CheckCircle2 className="size-12 text-primary" />
                    <CardTitle className="font-heading text-2xl">
                      Inquiry Received
                    </CardTitle>
                    <p className="max-w-sm text-sm text-muted-foreground">
                      Thank you, {form.name}. Our events team will reach out
                      to {form.phone || "you"} shortly to discuss your{" "}
                      {form.eventType || "event"}.
                    </p>
                    <div className="rounded-lg border border-primary/30 bg-primary/5 px-6 py-3">
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        Reference
                      </p>
                      <p className="font-heading text-xl font-semibold text-primary">
                        {referenceCode}
                      </p>
                    </div>
                    <Button variant="outline" onClick={resetInquiry}>
                      Submit Another Inquiry
                    </Button>
                  </CardContent>
                </Card>
              </Reveal>
            ) : (
              <Reveal>
                <Card className="border-primary/20">
                  <CardContent className="pt-6">
                    <form onSubmit={handleSubmit} className="grid gap-5">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-1.5">
                          <Label>Event Type</Label>
                          <Select
                            value={form.eventType}
                            onValueChange={(value) =>
                              setField("eventType", value as EventType)
                            }
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Select event type" />
                            </SelectTrigger>
                            <SelectContent>
                              {EVENT_TYPES.map((t) => (
                                <SelectItem key={t} value={t}>
                                  {t}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-1.5">
                          <Label htmlFor="eventDate">Event Date</Label>
                          <Input
                            id="eventDate"
                            type="date"
                            required
                            value={form.date}
                            onChange={(e) => setField("date", e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="grid gap-1.5">
                        <Label htmlFor="guestCount">Estimated Guest Count</Label>
                        <Input
                          id="guestCount"
                          type="number"
                          min={1}
                          required
                          value={form.guestCount}
                          onChange={(e) => setField("guestCount", e.target.value)}
                        />
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-1.5">
                          <Label htmlFor="eventName">Full Name</Label>
                          <Input
                            id="eventName"
                            required
                            value={form.name}
                            onChange={(e) => setField("name", e.target.value)}
                          />
                        </div>
                        <div className="grid gap-1.5">
                          <Label htmlFor="eventPhone">Phone Number</Label>
                          <Input
                            id="eventPhone"
                            type="tel"
                            required
                            value={form.phone}
                            onChange={(e) => setField("phone", e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="grid gap-1.5">
                        <Label htmlFor="eventEmail">Email</Label>
                        <Input
                          id="eventEmail"
                          type="email"
                          value={form.email}
                          onChange={(e) => setField("email", e.target.value)}
                        />
                      </div>

                      <div className="grid gap-1.5">
                        <Label htmlFor="eventMessage">Message</Label>
                        <Textarea
                          id="eventMessage"
                          placeholder="Tell us about your event — vision, package interest, anything we should know."
                          value={form.message}
                          onChange={(e) => setField("message", e.target.value)}
                        />
                      </div>

                      <Button type="submit" size="lg" className="btn-shimmer mt-2">
                        <Send data-icon="inline-start" />
                        Submit Inquiry
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </Reveal>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
