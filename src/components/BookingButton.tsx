import { BOOKING_URL } from "@/lib/site";

export default function BookingButton({ children }: { children: React.ReactNode }) {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="cta-button"
    >
      {children}
    </a>
  );
}
