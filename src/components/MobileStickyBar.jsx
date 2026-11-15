import React, { useEffect, useState } from "react";
import { MessageCircle, Sparkles } from "lucide-react";
import site from "../data/site.js";
import { useBooking } from "../context/BookingContext.jsx";
import { getSanitizedWhatsAppNumber } from "../utils/bookingSubmission.js";
import "./mobileStickyBar.css";

export default function MobileStickyBar() {
  const [visible, setVisible] = useState(false);
  const { openBooking } = useBooking();

  const cleanWhatsAppNumber = getSanitizedWhatsAppNumber(site.whatsappNumber);
  const whatsAppUrl = `https://wa.me/${cleanWhatsAppNumber}?text=${encodeURIComponent(
    "Hi Deepak! 👋 I am browsing your artwork portfolio and would like to ask about a custom commission."
  )}`;

  useEffect(() => {
    function handleScroll() {
      // Show when scrolled past 320px
      if (window.scrollY > 320) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="mobile-sticky-bar" role="region" aria-label="Quick Actions">
      <div className="mobile-sticky-inner">
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noreferrer"
          className="mobile-sticky-btn mobile-sticky-wa"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={16} strokeWidth={2.2} />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => openBooking({ source: "Mobile Sticky Bar" })}
          className="mobile-sticky-btn mobile-sticky-book"
          aria-label="Book artwork"
        >
          <Sparkles size={15} />
          <span>Book Artwork</span>
        </button>
      </div>
    </div>
  );
}
