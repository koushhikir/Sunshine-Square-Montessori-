"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  Send,
  ArrowUpRight,
} from "lucide-react";
import { SCHOOL_INFO } from "@/data/schoolData";
import { PencilUnderline } from "@/components/illustrations/SchoolDoodles";

interface FormState {
  parentName: string;
  email: string;
  phone: string;
  childAge: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  parentName: "",
  email: "",
  phone: "",
  childAge: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.parentName.trim() || !form.phone.trim() || !form.message.trim()) {
      setError("Please fill in your name, phone number, and enquiry message.");
      return;
    }

    setSubmitted(true);
    setForm(INITIAL_STATE);
  };

  return (
    <div className="bg-[#FBF9F3]">
      {/* Header */}
      <section className="drafting-paper border-b border-[#141A18]/12 py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D96B4F]">
            Contact Us • Rajarhat, Kolkata
          </span>
          <h1 className="mt-2 max-w-3xl font-serif text-5xl sm:text-6xl leading-[1.04] text-[#141A18]">
            Make an enquiry or schedule a campus visit.
          </h1>
          <PencilUnderline color="#F2B728" className="mt-3 w-52 h-3.5" />
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4B5752]">
            We welcome parents of children aged {SCHOOL_INFO.ageGroup} to tour
            our prepared classrooms at {SCHOOL_INFO.address}.
          </p>
        </div>
      </section>

      {/* Enquiry Form & Campus Details */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-7 rounded-3xl border-2 border-[#141A18] bg-white p-7 sm:p-10">
            <h2 className="font-serif text-3xl text-[#141A18]">
              Make an Enquiry
            </h2>
            <p className="mt-2 text-sm text-[#4B5752]">
              Share your questions or preferred visit time, and we will respond
              shortly.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border-2 border-[#141A18] bg-[#F2EFE6] p-7 space-y-3">
                <div className="flex items-center gap-2.5 text-[#141A18]">
                  <CheckCircle2 className="h-6 w-6 text-[#D96B4F]" />
                  <h3 className="font-serif text-2xl">
                    Thank you for reaching out
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#4B5752]">
                  Your enquiry has been received. Our admissions team will
                  contact you shortly, or you may call us directly on{" "}
                  {SCHOOL_INFO.phones[0].display}.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 inline-flex rounded-full border border-[#141A18] bg-white px-5 py-2 text-xs font-bold text-[#141A18]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#D96B4F] bg-[#F2EFE6] px-4 py-3 text-sm font-medium text-[#141A18]"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="parentName"
                      className="block text-xs font-bold uppercase tracking-[0.14em] text-[#4B5752] mb-2"
                    >
                      Parent / Guardian Name *
                    </label>
                    <input
                      id="parentName"
                      type="text"
                      required
                      value={form.parentName}
                      onChange={(e) =>
                        setForm({ ...form, parentName: e.target.value })
                      }
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-[#141A18]/25 bg-[#FBF9F3] px-4 py-3 text-sm text-[#141A18] placeholder:text-[#4B5752]/60 focus:border-[#141A18] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold uppercase tracking-[0.14em] text-[#4B5752] mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl border border-[#141A18]/25 bg-[#FBF9F3] px-4 py-3 text-sm text-[#141A18] placeholder:text-[#4B5752]/60 focus:border-[#141A18] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold uppercase tracking-[0.14em] text-[#4B5752] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="name@example.com"
                      className="w-full rounded-xl border border-[#141A18]/25 bg-[#FBF9F3] px-4 py-3 text-sm text-[#141A18] placeholder:text-[#4B5752]/60 focus:border-[#141A18] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="childAge"
                      className="block text-xs font-bold uppercase tracking-[0.14em] text-[#4B5752] mb-2"
                    >
                      Child&rsquo;s Age (1.8 – 6 Years)
                    </label>
                    <input
                      id="childAge"
                      type="text"
                      value={form.childAge}
                      onChange={(e) =>
                        setForm({ ...form, childAge: e.target.value })
                      }
                      placeholder="e.g., 2.5 years"
                      className="w-full rounded-xl border border-[#141A18]/25 bg-[#FBF9F3] px-4 py-3 text-sm text-[#141A18] placeholder:text-[#4B5752]/60 focus:border-[#141A18] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-bold uppercase tracking-[0.14em] text-[#4B5752] mb-2"
                  >
                    Message or Visit Request *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Tell us about your child or preferred visit date..."
                    className="w-full rounded-xl border border-[#141A18]/25 bg-[#FBF9F3] px-4 py-3 text-sm text-[#141A18] placeholder:text-[#4B5752]/60 focus:border-[#141A18] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#141A18] bg-[#F2B728] px-8 py-3.5 text-sm font-bold text-[#141A18] hover:bg-[#D96B4F] hover:text-white transition-colors"
                >
                  Submit Enquiry
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border-2 border-[#141A18] bg-[#F2EFE6] p-7 sm:p-9 space-y-6">
              <h2 className="font-serif text-3xl text-[#141A18]">
                Rajarhat Campus
              </h2>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 shrink-0 text-[#D96B4F] mt-0.5" />
                  <div>
                    <div className="font-bold text-[#141A18]">Address</div>
                    <p className="mt-0.5 text-[#4B5752]">{SCHOOL_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="h-5 w-5 shrink-0 text-[#D96B4F] mt-0.5" />
                  <div>
                    <div className="font-bold text-[#141A18]">Phone Numbers</div>
                    <div className="mt-0.5 flex flex-col gap-1">
                      {SCHOOL_INFO.phones.map((p) => (
                        <a
                          key={p.display}
                          href={p.href}
                          className="font-semibold text-[#141A18] hover:text-[#D96B4F] transition-colors"
                        >
                          {p.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="h-5 w-5 shrink-0 text-[#D96B4F] mt-0.5" />
                  <div>
                    <div className="font-bold text-[#141A18]">Email</div>
                    <a
                      href={`mailto:${SCHOOL_INFO.email}`}
                      className="mt-0.5 block font-semibold text-[#141A18] hover:text-[#D96B4F] transition-colors break-all"
                    >
                      {SCHOOL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="h-5 w-5 shrink-0 text-[#D96B4F] mt-0.5" />
                  <div>
                    <div className="font-bold text-[#141A18]">Visiting Hours</div>
                    <p className="mt-0.5 text-[#4B5752]">{SCHOOL_INFO.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div
              id="map"
              className="overflow-hidden rounded-3xl border-2 border-[#141A18] bg-white"
            >
              <div className="aspect-[16/10] w-full bg-[#F2EFE6]">
                <iframe
                  title="Sunshine Square Montessori Location Map"
                  src="https://maps.google.com/maps?q=Bellagio%20369%20Rajarhat%20Kolkata&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#141A18]/15 px-6 py-4 text-xs">
                <span className="font-bold text-[#141A18]">
                  {SCHOOL_INFO.address}
                </span>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(
                    SCHOOL_INFO.address
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#D96B4F] hover:underline"
                >
                  Open in Maps
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
