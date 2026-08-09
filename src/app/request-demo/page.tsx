"use client";

import React, { useState, useEffect, useId, useRef } from "react";
import Link from "next/link";
import "./request-demo.css";

interface TimezoneItem {
  id: string;
  name: string;
}

// Extensive list of global timezones matching Document360 & modern enterprise booking systems
const GLOBAL_TIMEZONES: TimezoneItem[] = [
  { id: "Pacific/Honolulu", name: "Honolulu, Hawaii" },
  { id: "America/Anchorage", name: "Anchorage, Alaska" },
  { id: "America/Los_Angeles", name: "San Francisco, Los Angeles, Seattle, Vancouver" },
  { id: "America/Phoenix", name: "Phoenix, Arizona" },
  { id: "America/Denver", name: "Denver, Salt Lake City, Calgary" },
  { id: "America/Chicago", name: "Chicago, Dallas, Houston, Mexico City" },
  { id: "America/New_York", name: "New York, Toronto, Miami, Boston, Washington D.C." },
  { id: "America/Caracas", name: "Caracas" },
  { id: "America/Santiago", name: "Santiago, Chile" },
  { id: "America/Halifax", name: "Halifax, Atlantic Time" },
  { id: "America/St_Johns", name: "St. John's, Newfoundland" },
  { id: "America/Argentina/Buenos_Aires", name: "City of Buenos Aires" },
  { id: "America/Montevideo", name: "Montevideo" },
  { id: "America/Sao_Paulo", name: "Brasilia, Sao Paulo, Rio de Janeiro" },
  { id: "America/Punta_Arenas", name: "Punta Arenas" },
  { id: "America/Cayenne", name: "Cayenne, Fortaleza" },
  { id: "America/Goose_Bay", name: "Saint Pierre and Miquelon" },
  { id: "America/Noronha", name: "Mid-Atlantic - Old" },
  { id: "Atlantic/Cape_Verde", name: "Cabo Verde Is." },
  { id: "Atlantic/Azores", name: "Azores" },
  { id: "Africa/Abidjan", name: "Sao Tome, Monrovia, Reykjavik" },
  { id: "UTC", name: "Coordinated Universal Time (UTC)" },
  { id: "Europe/London", name: "Dublin, Edinburgh, Lisbon, London" },
  { id: "Europe/Paris", name: "Paris, Berlin, Amsterdam, Brussels, Madrid, Rome" },
  { id: "Europe/Warsaw", name: "Warsaw, Prague, Budapest, Vienna" },
  { id: "Africa/Casablanca", name: "Casablanca" },
  { id: "Africa/Lagos", name: "Lagos, Algiers, Tunis" },
  { id: "Europe/Athens", name: "Athens, Bucharest, Helsinki, Kyiv, Riga, Tallinn" },
  { id: "Africa/Cairo", name: "Cairo" },
  { id: "Asia/Jerusalem", name: "Jerusalem" },
  { id: "Africa/Johannesburg", name: "Johannesburg, Harare, Pretoria" },
  { id: "Asia/Riyadh", name: "Riyadh, Kuwait, Baghdad, Doha" },
  { id: "Europe/Moscow", name: "Moscow, St. Petersburg" },
  { id: "Africa/Nairobi", name: "Nairobi, Addis Ababa" },
  { id: "Asia/Tehran", name: "Tehran" },
  { id: "Asia/Dubai", name: "Dubai, Abu Dhabi, Muscat, Baku, Tbilisi" },
  { id: "Asia/Kabul", name: "Kabul" },
  { id: "Asia/Tashkent", name: "Tashkent, Karachi, Islamabad" },
  { id: "Asia/Kolkata", name: "Kolkata, Mumbai, New Delhi, Bengaluru" },
  { id: "Asia/Kathmandu", name: "Kathmandu" },
  { id: "Asia/Dhaka", name: "Dhaka, Almaty, Astana" },
  { id: "Asia/Yangon", name: "Yangon, Cocos" },
  { id: "Asia/Bangkok", name: "Bangkok, Hanoi, Jakarta" },
  { id: "Asia/Singapore", name: "Singapore, Kuala Lumpur, Hong Kong, Beijing, Taipei, Manila" },
  { id: "Asia/Tokyo", name: "Tokyo, Seoul, Osaka" },
  { id: "Australia/Darwin", name: "Darwin" },
  { id: "Australia/Adelaide", name: "Adelaide" },
  { id: "Australia/Sydney", name: "Sydney, Melbourne, Canberra" },
  { id: "Australia/Brisbane", name: "Brisbane" },
  { id: "Pacific/Guam", name: "Guam, Port Moresby" },
  { id: "Pacific/Noumea", name: "Solomon Is., New Caledonia" },
  { id: "Pacific/Auckland", name: "Auckland, Wellington, Fiji" },
];

// Helper to format live time in each timezone
function formatTimezoneOption(tzId: string, name: string): string {
  try {
    const now = new Date();
    const timeStr = new Intl.DateTimeFormat("en-US", {
      timeZone: tzId,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(now);
    return `${name} (${timeStr})`;
  } catch {
    return name;
  }
}

// 30-minute time slots between 9:00 AM and 5:00 PM
const TIME_SLOTS = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
];

export default function RequestDemoPage() {
  // Unique IDs for form fields for accessibility
  const emailId = useId();
  const firstNameId = useId();
  const lastNameId = useId();
  const phoneId = useId();
  const jobTitleId = useId();
  const companyNameId = useId();
  const partnerSizeId = useId();
  const useCaseId = useId();
  const notesId = useId();

  // State
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedTimezone, setSelectedTimezone] = useState<string>("America/New_York");
  const [currentMonthDate, setCurrentMonthDate] = useState<Date>(new Date());
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  // Custom Timezone Dropdown State
  const [isTzDropdownOpen, setIsTzDropdownOpen] = useState<boolean>(false);
  const [tzSearchQuery, setTzSearchQuery] = useState<string>("");
  const tzDropdownRef = useRef<HTMLDivElement>(null);

  // Add to Calendar Dropdown State
  const [isCalDropdownOpen, setIsCalDropdownOpen] = useState<boolean>(false);
  const calDropdownRef = useRef<HTMLDivElement>(null);

  // Step 2 Form State
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [jobTitle, setJobTitle] = useState<string>("");
  const [companyName, setCompanyName] = useState<string>("");
  const [partnerSize, setPartnerSize] = useState<string>("11-50");
  const [useCase, setUseCase] = useState<string>("Deal Registration");
  const [notes, setNotes] = useState<string>("");

  // Status & Validation State
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isBooked, setIsBooked] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Auto-detect browser timezone on mount
  useEffect(() => {
    try {
      const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (detected) {
        setSelectedTimezone(detected);
      }
    } catch {
      setSelectedTimezone("America/New_York");
    }
    // Set default selected date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setSelectedDate(formatDateKey(tomorrow));
  }, []);

  // Close timezone and calendar dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (tzDropdownRef.current && !tzDropdownRef.current.contains(e.target as Node)) {
        setIsTzDropdownOpen(false);
      }
      if (calDropdownRef.current && !calDropdownRef.current.contains(e.target as Node)) {
        setIsCalDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter timezones for search
  const filteredTimezones = GLOBAL_TIMEZONES.filter(
    (tz) =>
      tz.name.toLowerCase().includes(tzSearchQuery.toLowerCase()) ||
      tz.id.toLowerCase().includes(tzSearchQuery.toLowerCase())
  );

  const selectedTzObj = GLOBAL_TIMEZONES.find((tz) => tz.id === selectedTimezone) || {
    id: selectedTimezone,
    name: selectedTimezone,
  };
  const selectedTzLabel = formatTimezoneOption(selectedTzObj.id, selectedTzObj.name);

  // Calendar calculations
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 60);

  const year = currentMonthDate.getFullYear();
  const month = currentMonthDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // Adjust starting day (Monday = 0)
  let startingDay = firstDayOfMonth.getDay() - 1;
  if (startingDay < 0) startingDay = 6;

  const handlePrevMonth = () => {
    const prev = new Date(year, month - 1, 1);
    if (prev >= new Date(today.getFullYear(), today.getMonth(), 1)) {
      setCurrentMonthDate(prev);
    }
  };

  const handleNextMonth = () => {
    const next = new Date(year, month + 1, 1);
    if (next <= maxDate) {
      setCurrentMonthDate(next);
    }
  };

  function formatDateKey(d: Date): string {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }

  function formatDisplayDate(dateStr: string): string {
    if (!dateStr) return "";
    const [y, m, d] = dateStr.split("-").map(Number);
    const dateObj = new Date(y, m - 1, d);
    return dateObj.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  // Validate Step 1
  const validateEmail = (e: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  };

  const handleGoToStep2 = () => {
    const newErrors: Record<string, string> = {};
    if (!selectedDate) newErrors.date = "Please select a date on the calendar.";
    if (!selectedTimeSlot) newErrors.time = "Please select a time slot.";
    if (!email) {
      newErrors.email = "Work email is required.";
    } else if (!validateEmail(email)) {
      newErrors.email = "Please enter a valid work email address.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setStep(2);
  };

  // Validate Step 2 & Submit
  const handleConfirmDemo = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!firstName.trim()) newErrors.firstName = "First name is required.";
    if (!lastName.trim()) newErrors.lastName = "Last name is required.";
    if (!jobTitle.trim()) newErrors.jobTitle = "Job title is required.";
    if (!companyName.trim()) newErrors.companyName = "Company name is required.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const payload = {
        date: selectedDate,
        time: selectedTimeSlot,
        timezone: selectedTimezone,
        email,
        firstName,
        lastName,
        phone,
        jobTitle,
        companyName,
        partnerSize,
        useCase,
        notes,
      };

      const res = await fetch("/api/request-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit demo request.");
      }

      setIsBooked(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong — please try again or email sales@alignxchannelos.com directly.";
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Generate Calendar Web Links
  const getGoogleCalendarUrl = () => {
    const title = encodeURIComponent("AlignX ChannelOS Platform Demo");
    const details = encodeURIComponent(`Tailored 20-minute product walkthrough with AlignX ChannelOS channel architects.\n\nName: ${firstName} ${lastName}\nCompany: ${companyName}\nUse Case: ${useCase}`);
    const location = encodeURIComponent("Online Video Meeting (Link provided via email)");
    const startDateStr = (selectedDate || "2026-08-11").replace(/-/g, "");
    const dates = `${startDateStr}T140000Z/${startDateStr}T143000Z`;

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
  };

  const getOutlookCalendarUrl = () => {
    const title = encodeURIComponent("AlignX ChannelOS Platform Demo");
    const body = encodeURIComponent(`Tailored 20-minute product walkthrough with AlignX ChannelOS channel architects.\n\nName: ${firstName} ${lastName}\nCompany: ${companyName}\nUse Case: ${useCase}`);
    const location = encodeURIComponent("Online Video Meeting (Link provided via email)");
    const startDateStr = (selectedDate || "2026-08-11").replace(/-/g, "");
    const startdt = `${startDateStr}T14:00:00Z`;
    const enddt = `${startDateStr}T14:30:00Z`;

    return `https://outlook.office.com/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent&subject=${title}&body=${body}&location=${location}&startdt=${startdt}&enddt=${enddt}`;
  };

  // Generate .ics Calendar Invite File
  const handleDownloadICS = () => {
    const [y, m, d] = selectedDate.split("-").map(Number);
    const startDate = new Date(y, m - 1, d);

    const yearStr = startDate.getFullYear();
    const monthStr = String(startDate.getMonth() + 1).padStart(2, "0");
    const dayStr = String(startDate.getDate()).padStart(2, "0");

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//AlignX ChannelOS//Demo Booking//EN
CALSCALE:GREGORIAN
METHOD:REQUEST
BEGIN:VEVENT
SUMMARY:AlignX ChannelOS Platform Demo
DESCRIPTION:Tailored 20-minute product walkthrough with AlignX ChannelOS channel architects.\\n\\nName: ${firstName} ${lastName}\\nCompany: ${companyName}\\nUse Case: ${useCase}
LOCATION:Online Video Meeting (Link provided via email)
DTSTART:${yearStr}${monthStr}${dayStr}T140000Z
DTEND:${yearStr}${monthStr}${dayStr}T143000Z
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `AlignX-Demo-${selectedDate}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="demo-page-root">
      {/* HEADER BAR */}
      <header className="demo-header">
        <div className="demo-header-inner">
          <Link href="/" className="demo-logo-link">
            <img src="/logo.png" alt="AlignX Logo" className="demo-logo-img" />
          </Link>
          <Link href="/" className="demo-back-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to Homepage
          </Link>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <div className="demo-wrap">
        <div className="demo-grid">
          {/* LEFT REASSURANCE COLUMN */}
          <div className="demo-reassurance-col">
            <div className="demo-pill-badge">
              <span className="dot"></span> Live 1-on-1 Walkthrough
            </div>

            <h1 className="demo-heading">See AlignX ChannelOS in action</h1>
            <p className="demo-sub">
              A 20-minute walkthrough of your partner dashboard, deal registration, and rewards setup — tailored to how your channel program runs today.
            </p>

            <ul className="demo-features-list">
              <li>
                <div className="check-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <strong>Partner Directory &amp; Tiers</strong>
                  <p>Bronze, Silver, Gold progression &amp; automated governance rules.</p>
                </div>
              </li>

              <li>
                <div className="check-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <strong>Deal Registration &amp; Pipeline Views</strong>
                  <p>Kanban &amp; table views with conflict-free approval workflows.</p>
                </div>
              </li>

              <li>
                <div className="check-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <strong>Rewards, MDF &amp; Payouts</strong>
                  <p>Automated spiff tracking, rebate claims, and proof-of-performance uploads.</p>
                </div>
              </li>

              <li>
                <div className="check-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <strong>Security &amp; Multi-Tenant Setup</strong>
                  <p>Role-based access controls, Salesforce/HubSpot bi-directional sync.</p>
                </div>
              </li>
            </ul>

            {/* TRUST SIGNALS */}
            <div className="demo-trust-badges">
              <div className="trust-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2f5fde" strokeWidth="2.2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span>MFA + SSO Ready</span>
              </div>
              <div className="trust-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2f5fde" strokeWidth="2.2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>Multi-Tenant &amp; Enterprise-Ready</span>
              </div>
            </div>
          </div>

          {/* RIGHT BOOKING WIDGET CARD */}
          <div className="demo-card-col">
            <div className="demo-card">
              {isBooked ? (
                /* CONFIRMATION STATE */
                <div className="demo-confirmation">
                  <div className="success-badge-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <h2>You&apos;re booked!</h2>
                  <p className="conf-sub">
                    We&apos;ve reserved your demo walkthrough. A calendar invitation and video link have been sent to <strong>{email}</strong>.
                  </p>

                  <div className="conf-details-box">
                    <div className="conf-detail-row">
                      <span className="lbl">Date:</span>
                      <span className="val">{formatDisplayDate(selectedDate)}</span>
                    </div>
                    <div className="conf-detail-row">
                      <span className="lbl">Time:</span>
                      <span className="val">{selectedTimeSlot}</span>
                    </div>
                    <div className="conf-detail-row">
                      <span className="lbl">Timezone:</span>
                      <span className="val">{selectedTzObj.name}</span>
                    </div>
                    <div className="conf-detail-row">
                      <span className="lbl">Host:</span>
                      <span className="val">AlignX Channel Architect</span>
                    </div>
                  </div>

                  {/* ADD TO CALENDAR DROPDOWN */}
                  <div className="add-cal-wrapper" ref={calDropdownRef} style={{ position: "relative", width: "100%", marginBottom: "14px" }}>
                    <button
                      type="button"
                      className="btn-add-cal"
                      onClick={() => setIsCalDropdownOpen(!isCalDropdownOpen)}
                      aria-expanded={isCalDropdownOpen}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      <span>Add to Calendar</span>
                      <span style={{ marginLeft: "4px", fontSize: "11px", transition: "transform 0.2s ease", transform: isCalDropdownOpen ? "rotate(180deg)" : "rotate(0deg)" }}>▾</span>
                    </button>

                    {isCalDropdownOpen && (
                      <div className="add-cal-menu">
                        <a
                          href={getGoogleCalendarUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="add-cal-item"
                          onClick={() => setIsCalDropdownOpen(false)}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="#4285F4">
                            <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/>
                          </svg>
                          Google Calendar
                        </a>

                        <a
                          href={getOutlookCalendarUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="add-cal-item"
                          onClick={() => setIsCalDropdownOpen(false)}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="#0078D4">
                            <path d="M21 4H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H3V8h18v10z"/>
                          </svg>
                          Outlook / Office 365
                        </a>

                        <button
                          type="button"
                          className="add-cal-item"
                          onClick={() => {
                            handleDownloadICS();
                            setIsCalDropdownOpen(false);
                          }}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2F5FDE" strokeWidth="2.2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                            <polyline points="7 10 12 15 17 10"/>
                            <line x1="12" y1="15" x2="12" y2="3"/>
                          </svg>
                          Download .ics File (Apple / Outlook)
                        </button>
                      </div>
                    )}
                  </div>

                  <Link href="/" className="btn-back-home">
                    Return to AlignX Homepage →
                  </Link>
                </div>
              ) : step === 1 ? (
                /* STEP 1: PICK A TIME */
                <div className="demo-step-1">
                  <div className="step-header">
                    <span className="step-badge">Step 1 of 2</span>
                    <h2>Select Date &amp; Time</h2>
                  </div>

                  {/* CUSTOM REACT TIMEZONE SELECTOR DROPDOWN */}
                  <div className="custom-tz-container" ref={tzDropdownRef}>
                    <div className="custom-tz-header-row">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2f5fde" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="2" y1="12" x2="22" y2="12" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                      <span className="custom-tz-title">Timezone</span>
                    </div>

                    <button
                      type="button"
                      className={`custom-tz-trigger ${isTzDropdownOpen ? "open" : ""}`}
                      onClick={() => setIsTzDropdownOpen(!isTzDropdownOpen)}
                      aria-expanded={isTzDropdownOpen}
                      aria-label="Select timezone"
                    >
                      <span className="custom-tz-trigger-text">{selectedTzLabel}</span>
                      <div className={`custom-tz-arrow ${isTzDropdownOpen ? "rotate" : ""}`}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5b6478" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </div>
                    </button>

                    {isTzDropdownOpen && (
                      <div className="custom-tz-dropdown-menu">
                        <div className="custom-tz-search-box">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8a92a6" strokeWidth="2.2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                          </svg>
                          <input
                            type="text"
                            className="custom-tz-search-input"
                            placeholder="Search city or timezone..."
                            value={tzSearchQuery}
                            onChange={(e) => setTzSearchQuery(e.target.value)}
                            autoFocus
                          />
                        </div>

                        <div className="custom-tz-options-list">
                          {filteredTimezones.length === 0 ? (
                            <div className="custom-tz-no-results">No timezones found matching &quot;{tzSearchQuery}&quot;</div>
                          ) : (
                            filteredTimezones.map((tz) => {
                              const isSelected = tz.id === selectedTimezone;
                              const formatted = formatTimezoneOption(tz.id, tz.name);
                              const parts = formatted.split(" (");
                              const cityName = parts[0];
                              const timePart = parts[1] ? parts[1].replace(")", "") : "";

                              return (
                                <button
                                  key={tz.id}
                                  type="button"
                                  className={`custom-tz-option-item ${isSelected ? "selected" : ""}`}
                                  onClick={() => {
                                    setSelectedTimezone(tz.id);
                                    setIsTzDropdownOpen(false);
                                    setTzSearchQuery("");
                                  }}
                                >
                                  <div className="custom-tz-option-main">
                                    <span className="custom-tz-option-city">{cityName}</span>
                                    <span className="custom-tz-option-time">{timePart}</span>
                                  </div>
                                  {isSelected && (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3">
                                      <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                  )}
                                </button>
                              );
                            })
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Calendar Header */}
                  <div className="cal-nav">
                    <button
                      type="button"
                      className="cal-nav-btn"
                      onClick={handlePrevMonth}
                      aria-label="Previous Month"
                    >
                      ‹
                    </button>
                    <span className="cal-month-title">
                      {currentMonthDate.toLocaleDateString("en-US", {
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                    <button
                      type="button"
                      className="cal-nav-btn"
                      onClick={handleNextMonth}
                      aria-label="Next Month"
                    >
                      ›
                    </button>
                  </div>

                  {/* Calendar Grid */}
                  <div className="cal-grid">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                      <div key={day} className="cal-day-hdr">
                        {day}
                      </div>
                    ))}

                    {/* Empty leading cells */}
                    {Array.from({ length: startingDay }).map((_, idx) => (
                      <div key={`empty-${idx}`} className="cal-day-cell empty" />
                    ))}

                    {/* Days of month */}
                    {Array.from({ length: daysInMonth }).map((_, idx) => {
                      const dayNum = idx + 1;
                      const dateObj = new Date(year, month, dayNum);
                      dateObj.setHours(0, 0, 0, 0);

                      const isPast = dateObj < today;
                      const isTooFar = dateObj > maxDate;
                      const isDisabled = isPast || isTooFar;

                      const dateKey = formatDateKey(dateObj);
                      const isSelected = selectedDate === dateKey;
                      const isToday = dateKey === formatDateKey(new Date());

                      return (
                        <button
                          key={dayNum}
                          type="button"
                          disabled={isDisabled}
                          className={`cal-day-cell ${isSelected ? "selected" : ""} ${isToday ? "today" : ""} ${isDisabled ? "disabled" : ""}`}
                          onClick={() => {
                            setSelectedDate(dateKey);
                            setErrors((prev) => ({ ...prev, date: "" }));
                          }}
                        >
                          {dayNum}
                        </button>
                      );
                    })}
                  </div>
                  {errors.date && <div className="inline-error">{errors.date}</div>}

                  {/* Time Slots List */}
                  <div className="slots-section">
                    <label className="slots-label">
                      Available Slots for {formatDisplayDate(selectedDate)}:
                    </label>
                    <div className="slots-grid">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          className={`slot-pill ${selectedTimeSlot === slot ? "active" : ""}`}
                          onClick={() => {
                            setSelectedTimeSlot(slot);
                            setErrors((prev) => ({ ...prev, time: "" }));
                          }}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    {errors.time && <div className="inline-error">{errors.time}</div>}
                  </div>

                  {/* Email Input */}
                  <div className="form-group" style={{ marginTop: "20px" }}>
                    <label htmlFor={emailId} className="field-label">Work Email Address *</label>
                    <input
                      id={emailId}
                      type="email"
                      className={`form-input ${errors.email ? "has-error" : ""}`}
                      placeholder="alex@company.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErrors((prev) => ({ ...prev, email: "" }));
                      }}
                    />
                    {errors.email && <div className="inline-error">{errors.email}</div>}
                  </div>

                  {/* Step 1 Primary Action */}
                  <button
                    type="button"
                    className="btn-step-primary"
                    onClick={handleGoToStep2}
                  >
                    Reserve this time →
                  </button>
                </div>
              ) : (
                /* STEP 2: TELL US ABOUT YOU */
                <form className="demo-step-2" onSubmit={handleConfirmDemo}>
                  <div className="step-2-top-bar">
                    <button
                      type="button"
                      className="btn-back-step"
                      onClick={() => setStep(1)}
                      aria-label="Back to Step 1"
                    >
                      ← Change time
                    </button>
                    <span className="step-badge">Step 2 of 2</span>
                  </div>

                  <div className="step-header" style={{ marginBottom: "16px" }}>
                    <h2>Almost there — tell us about you</h2>
                    <p className="step-sub">
                      Selected slot: <strong>{formatDisplayDate(selectedDate)} at {selectedTimeSlot}</strong> ({selectedTzObj.name})
                    </p>
                  </div>

                  {errorMessage && <div className="banner-error">{errorMessage}</div>}

                  <div className="form-row">
                    <div className="form-group flex-1">
                      <label htmlFor={firstNameId} className="field-label">First Name *</label>
                      <input
                        id={firstNameId}
                        type="text"
                        className={`form-input ${errors.firstName ? "has-error" : ""}`}
                        value={firstName}
                        onChange={(e) => {
                          setFirstName(e.target.value);
                          setErrors((prev) => ({ ...prev, firstName: "" }));
                        }}
                      />
                      {errors.firstName && <div className="inline-error">{errors.firstName}</div>}
                    </div>

                    <div className="form-group flex-1">
                      <label htmlFor={lastNameId} className="field-label">Last Name *</label>
                      <input
                        id={lastNameId}
                        type="text"
                        className={`form-input ${errors.lastName ? "has-error" : ""}`}
                        value={lastName}
                        onChange={(e) => {
                          setLastName(e.target.value);
                          setErrors((prev) => ({ ...prev, lastName: "" }));
                        }}
                      />
                      {errors.lastName && <div className="inline-error">{errors.lastName}</div>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group flex-1">
                      <label htmlFor={jobTitleId} className="field-label">Job Title *</label>
                      <input
                        id={jobTitleId}
                        type="text"
                        className={`form-input ${errors.jobTitle ? "has-error" : ""}`}
                        placeholder="VP of Channel / Alliances"
                        value={jobTitle}
                        onChange={(e) => {
                          setJobTitle(e.target.value);
                          setErrors((prev) => ({ ...prev, jobTitle: "" }));
                        }}
                      />
                      {errors.jobTitle && <div className="inline-error">{errors.jobTitle}</div>}
                    </div>

                    <div className="form-group flex-1">
                      <label htmlFor={companyNameId} className="field-label">Company Name *</label>
                      <input
                        id={companyNameId}
                        type="text"
                        className={`form-input ${errors.companyName ? "has-error" : ""}`}
                        placeholder="Acme Corp"
                        value={companyName}
                        onChange={(e) => {
                          setCompanyName(e.target.value);
                          setErrors((prev) => ({ ...prev, companyName: "" }));
                        }}
                      />
                      {errors.companyName && <div className="inline-error">{errors.companyName}</div>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group flex-1">
                      <label htmlFor={phoneId} className="field-label">Phone Number (Optional)</label>
                      <input
                        id={phoneId}
                        type="tel"
                        className="form-input"
                        placeholder="+1 (555) 000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>

                    <div className="form-group flex-1">
                      <label htmlFor={partnerSizeId} className="field-label">Partner Network Size *</label>
                      <select
                        id={partnerSizeId}
                        className="form-select"
                        value={partnerSize}
                        onChange={(e) => setPartnerSize(e.target.value)}
                      >
                        <option value="1-10">1 – 10 Partners</option>
                        <option value="11-50">11 – 50 Partners</option>
                        <option value="51-100">51 – 100 Partners</option>
                        <option value="100+">100+ Partners</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor={useCaseId} className="field-label">Primary Use Case *</label>
                    <select
                      id={useCaseId}
                      className="form-select"
                      value={useCase}
                      onChange={(e) => setUseCase(e.target.value)}
                    >
                      <option value="Deal Registration">Deal Registration</option>
                      <option value="Partner & Tier Management">Partner &amp; Tier Management</option>
                      <option value="Rewards & Payouts">Rewards &amp; Payouts</option>
                      <option value="Enablement & Certification">Enablement &amp; Certification</option>
                      <option value="Platform Security / Multi-Tenant Setup">Platform Security / Multi-Tenant Setup</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor={notesId} className="field-label">What channel problem are you looking to solve?</label>
                    <textarea
                      id={notesId}
                      className="form-textarea"
                      rows={3}
                      placeholder="Tell us about your current partner setup, spreadsheets, or pipeline goals…"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>

                  {/* FINE PRINT */}
                  <p className="fine-print">
                    By booking a demo you agree to our{" "}
                    <Link href="/terms" target="_blank" className="link-terms">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy" target="_blank" className="link-terms">
                      Privacy Policy
                    </Link>
                    .
                  </p>

                  <button
                    type="submit"
                    className="btn-step-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Booking your demo…" : "Confirm Demo"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
