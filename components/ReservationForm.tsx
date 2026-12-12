"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { format, startOfDay } from "date-fns";
import {
  AlertCircle,
  Calendar as CalendarIcon,
  CheckCircle2,
  Clock,
  MapPin,
  Users,
} from "lucide-react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Calendar } from "./ui/calendar";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { mapMarkers } from "@/data/mapMarkers";
import { useBranch } from "./BranchContext";

const STORAGE_KEY = "lasa_kitchen_reservation_v1";

const TIME_SLOTS = [
  "5:30 PM",
  "6:15 PM",
  "7:00 PM",
  "7:45 PM",
  "8:30 PM",
  "9:15 PM",
];

interface SavedReservation {
  code: string;
  firstName: string;
  lastName: string;
  email: string;
  branchId: string;
  dateISO: string;
  timeSlot: string;
  guests: string;
}

export default function ReservationForm() {
  const { selectedBranchId, setSelectedBranchId } = useBranch();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [timeSlot, setTimeSlot] = useState<string>("");
  const [guests, setGuests] = useState<string>("");
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<SavedReservation | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedReservation;
        if (parsed && parsed.code && parsed.dateISO) {
          setConfirmed(parsed);
        }
      }
    } catch {
      // Ignore invalid localStorage state
    }
  }, []);

  const today = useMemo(() => startOfDay(new Date()), []);

  const selectedBranch = useMemo(
    () =>
      mapMarkers.find((b) => b.id === (confirmed?.branchId ?? selectedBranchId)) ??
      mapMarkers[0],
    [confirmed?.branchId, selectedBranchId]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!firstName.trim() || !lastName.trim()) {
      setError("Please enter both your first and last name.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please provide a valid email address for your booking receipt.");
      return;
    }
    if (!date) {
      setError("Please select a dining date.");
      return;
    }
    if (!timeSlot) {
      setError("Please choose an available seating time.");
      return;
    }
    if (!guests) {
      setError("Please select the number of guests.");
      return;
    }

    const code = `LK-${Math.floor(1000 + Math.random() * 9000)}`;
    const reservation: SavedReservation = {
      code,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      branchId: selectedBranchId,
      dateISO: date.toISOString(),
      timeSlot,
      guests,
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reservation));
    } catch {
      // Ignore storage quota errors
    }
    setConfirmed(reservation);
  };

  const handleModify = () => {
    if (confirmed) {
      setFirstName(confirmed.firstName);
      setLastName(confirmed.lastName);
      setEmail(confirmed.email);
      setSelectedBranchId(confirmed.branchId);
      setDate(new Date(confirmed.dateISO));
      setTimeSlot(confirmed.timeSlot);
      setGuests(confirmed.guests);
    }
    setConfirmed(null);
  };

  const handleCancel = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setConfirmed(null);
    setFirstName("");
    setLastName("");
    setEmail("");
    setDate(undefined);
    setTimeSlot("");
    setGuests("");
    setError(null);
  };

  if (confirmed) {
    const formattedDate = format(new Date(confirmed.dateISO), "EEEE, MMM d, yyyy");
    return (
      <div className="bg-white/5 border border-orange-light/40 rounded-sm p-6 md:p-8 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-orange-light shrink-0 mt-0.5" />
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-orange-light font-semibold">
                Table Confirmed
              </p>
              <h3 className="font-lora text-2xl text-white mt-1">
                We look forward to hosting you, {confirmed.firstName}
              </h3>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <span className="text-xs text-white/60 block">Reference Code</span>
            <span className="font-mono text-lg font-semibold text-orange-light tabular-nums">
              {confirmed.code}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 text-sm">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-orange-light shrink-0 mt-1" />
            <div>
              <span className="text-xs text-white/55 block">Location</span>
              <span className="font-medium text-white">{selectedBranch.title}</span>
              <span className="text-xs text-white/65 block mt-0.5">
                {selectedBranch.address}
              </span>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-orange-light shrink-0 mt-1" />
            <div>
              <span className="text-xs text-white/55 block">Date &amp; Time</span>
              <span className="font-medium text-white block">{formattedDate}</span>
              <span className="text-xs text-white/75 tabular-nums">
                {confirmed.timeSlot}
              </span>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Users className="w-4 h-4 text-orange-light shrink-0 mt-1" />
            <div>
              <span className="text-xs text-white/55 block">Party Size</span>
              <span className="font-medium text-white tabular-nums">
                {confirmed.guests} {confirmed.guests === "1" ? "Guest" : "Guests"}
              </span>
              <span className="text-xs text-white/65 block mt-0.5 truncate max-w-[200px]">
                {confirmed.email}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-end">
          <Button type="button" variant="outline" onClick={handleModify}>
            Modify Booking
          </Button>
          <Button type="button" variant="green" onClick={handleCancel}>
            Cancel Reservation
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-y-6">
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2.5 bg-pink/15 border border-pink/50 text-white px-4 py-3 rounded-sm text-sm"
        >
          <AlertCircle className="w-4 h-4 text-orange-light shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-6">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="firstname">First Name</Label>
            <Input
              id="firstname"
              type="text"
              placeholder="e.g. Mateo"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="lastname">Last Name</Label>
            <Input
              id="lastname"
              type="text"
              placeholder="e.g. Dela Cruz"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="mateo.delacruz@email.ph"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <Label>Kitchen Location</Label>
            <Select
              value={selectedBranchId}
              onValueChange={setSelectedBranchId}
            >
              <SelectTrigger className="w-full" aria-label="Select kitchen location">
                <SelectValue placeholder="Choose a kitchen" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Metro Manila Locations</SelectLabel>
                  {mapMarkers.map((branch) => (
                    <SelectItem key={branch.id} value={branch.id}>
                      {branch.title} ({branch.neighborhood})
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <Label>Date</Label>
            <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="input"
                  className={cn(
                    "w-full justify-start text-left font-normal px-5",
                    !date && "text-white/55"
                  )}
                >
                  <CalendarIcon className="mr-2.5 h-4 w-4 text-orange-light shrink-0" />
                  <span className="truncate">
                    {date ? format(date, "MMM d, yyyy") : "Pick a date"}
                  </span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(day) => {
                    setDate(day);
                    if (day) setIsCalendarOpen(false);
                  }}
                  disabled={{ before: today }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div>
            <Label>Seating Time</Label>
            <Select value={timeSlot} onValueChange={setTimeSlot}>
              <SelectTrigger className="w-full" aria-label="Select seating time">
                <SelectValue placeholder="Select time" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Dinner Seating</SelectLabel>
                  {TIME_SLOTS.map((slot) => (
                    <SelectItem key={slot} value={slot}>
                      {slot}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Guests</Label>
            <Select value={guests} onValueChange={setGuests}>
              <SelectTrigger className="w-full" aria-label="Select party size">
                <SelectValue placeholder="Party size" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Guests</SelectLabel>
                  {["1", "2", "3", "4", "5", "6", "7", "8"].map((num) => (
                    <SelectItem key={num} value={num}>
                      {num} {num === "1" ? "Guest" : "Guests"}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <p className="text-xs text-white/65">
            Selected: <span className="text-white/90">{selectedBranch.address}</span>
          </p>
          <Button type="submit" variant="orange" className="uppercase w-full sm:w-auto">
            Confirm Reservation
          </Button>
        </div>
      </div>
    </form>
  );
}
