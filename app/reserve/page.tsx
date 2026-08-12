"use client";

import Image from "next/image";
import { CalendarCheck2, CheckCircle2, PartyPopper } from "lucide-react";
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
} from "@/components/ui/card";
import { Reveal } from "@/components/site/reveal";
import { JaaliDivider } from "@/components/site/jaali-divider";
import {
  useReservationStore,
  type ReservationTime,
  type SeatingPreference,
} from "@/lib/store/reservation-store";

const TIME_OPTIONS: ReservationTime[] = ["Lunch", "Dinner", "Live Music Night"];
const SEATING_OPTIONS: SeatingPreference[] = ["Indoor Lounge", "Open Rooftop"];

export default function ReservePage() {
  const { form, isConfirmed, referenceCode, setField, confirmReservation, resetReservation } =
    useReservationStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.date || !form.time || !form.seating || !form.name || !form.phone) {
      toast.error("Please fill in all required fields.");
      return;
    }
    confirmReservation();
  };

  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1527169402691-feff5539e52c?q=80&w=2000&auto=format&fit=crop"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>

      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <Reveal className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">
            Table Reservation
          </p>
          <h1 className="mt-3 font-heading text-4xl font-medium sm:text-5xl">
            Reserve Your Evening
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Choose your date, time, and seating — from an intimate indoor
            lounge table to an open rooftop view.
          </p>
        </Reveal>

        <JaaliDivider className="my-10" />

        {isConfirmed ? (
          <Reveal>
            <Card className="gold-glow border-primary/30 text-center">
              <CardContent className="flex flex-col items-center gap-4 py-10">
                <CheckCircle2 className="size-12 text-primary" />
                <CardTitle className="font-heading text-2xl">
                  Reservation Confirmed
                </CardTitle>
                <p className="max-w-sm text-sm text-muted-foreground">
                  We look forward to hosting you, {form.name}. A member of
                  our team will confirm details by phone closer to your
                  visit.
                </p>
                <div className="rounded-lg border border-primary/30 bg-primary/5 px-6 py-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Reference
                  </p>
                  <p className="font-heading text-xl font-semibold text-primary">
                    {referenceCode}
                  </p>
                </div>
                <dl className="grid w-full grid-cols-2 gap-3 text-left text-sm">
                  <div>
                    <dt className="text-muted-foreground">Date</dt>
                    <dd>{form.date}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Time</dt>
                    <dd>{form.time}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Party Size</dt>
                    <dd>{form.partySize} guests</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Seating</dt>
                    <dd>{form.seating}</dd>
                  </div>
                </dl>
                <Button variant="outline" onClick={resetReservation}>
                  Make Another Reservation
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
                      <Label htmlFor="date">Date</Label>
                      <Input
                        id="date"
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) => setField("date", e.target.value)}
                      />
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor="partySize">Party Size</Label>
                      <Input
                        id="partySize"
                        type="number"
                        min={1}
                        max={30}
                        required
                        value={form.partySize}
                        onChange={(e) => setField("partySize", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-1.5">
                      <Label>Time</Label>
                      <Select
                        value={form.time}
                        onValueChange={(value) =>
                          setField("time", value as ReservationTime)
                        }
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent>
                          {TIME_OPTIONS.map((t) => (
                            <SelectItem key={t} value={t}>
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-1.5">
                      <Label>Seating Preference</Label>
                      <Select
                        value={form.seating}
                        onValueChange={(value) =>
                          setField("seating", value as SeatingPreference)
                        }
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select seating" />
                        </SelectTrigger>
                        <SelectContent>
                          {SEATING_OPTIONS.map((s) => (
                            <SelectItem key={s} value={s}>
                              {s}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-1.5">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        required
                        value={form.name}
                        onChange={(e) => setField("name", e.target.value)}
                      />
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setField("phone", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid gap-1.5">
                    <Label htmlFor="occasion">Occasion Note (optional)</Label>
                    <Textarea
                      id="occasion"
                      placeholder="Anniversary, birthday, live music night…"
                      value={form.occasion}
                      onChange={(e) => setField("occasion", e.target.value)}
                    />
                  </div>

                  <Button type="submit" size="lg" className="btn-shimmer mt-2">
                    <CalendarCheck2 data-icon="inline-start" />
                    Confirm Reservation
                  </Button>
                </form>
              </CardContent>
            </Card>
          </Reveal>
        )}

        <div className="mt-10 text-center text-sm text-muted-foreground">
          <p className="inline-flex items-center gap-1.5">
            <PartyPopper className="size-4 text-primary" />
            Planning a wedding or private party instead?{" "}
            <a href="/events" className="text-primary underline underline-offset-4">
              Visit Banquet &amp; Events
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
