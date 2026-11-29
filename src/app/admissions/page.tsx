import type { Metadata } from "next";
import { ArrowUpRight, Calendar, Phone } from "lucide-react";
import {
  ADMISSION_GOOGLE_FORM_URL,
  ADMISSION_STEPS,
  REQUIRED_DOCUMENTS,
  SCHOOL_INFO,
} from "@/data/schoolData";
import {
  PaperPlaneSvg,
  PencilSvg,
  PencilUnderline,
} from "@/components/illustrations/SchoolDoodles";

export const metadata: Metadata = {
  title: "Admissions & Online Registration",
  description: `Apply online for Sunshine Square Montessori in Rajarhat, Kolkata. Welcoming children ages ${SCHOOL_INFO.ageGroup}.`,
};

export default function AdmissionsPage() {
  return (
    <div className="bg-[#FBF9F3]">
      {/* Header */}
      <section className="drafting-paper border-b border-[#141A18]/12 py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D96B4F]">
              Admissions • Ages {SCHOOL_INFO.ageGroup}
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl leading-[1.04] text-[#141A18]">
              Online Registration &amp; Gentle Settling-In.
            </h1>
            <PencilUnderline color="#F2B728" className="w-52 h-3.5" />
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#4B5752]">
              Begin your child&rsquo;s admission journey online. Once your
              registration form is submitted, our Rajarhat team will reach out
              to arrange a personal campus walkthrough.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href={ADMISSION_GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#141A18] bg-[#F2B728] px-7 py-4 text-sm font-bold text-[#141A18] hover:bg-[#D96B4F] hover:text-white transition-colors"
              >
                Open Online Registration Form
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl border-2 border-[#141A18] bg-[#F2EFE6] p-7 sm:p-9 space-y-5">
            <div className="flex items-center gap-3 border-b border-[#141A18]/15 pb-4">
              <Calendar className="h-5 w-5 text-[#D96B4F]" />
              <h2 className="font-serif text-2xl text-[#141A18]">
                Age Criteria (1.8 – 6 Years)
              </h2>
            </div>
            <dl className="space-y-4 text-sm">
              <div className="flex justify-between gap-4 border-b border-[#141A18]/10 pb-3">
                <dt className="text-[#4B5752]">Toddler &amp; Practical Life</dt>
                <dd className="font-bold text-[#141A18]">1.8 – 3 Years</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#141A18]/10 pb-3">
                <dt className="text-[#4B5752]">Sensorial &amp; Language</dt>
                <dd className="font-bold text-[#141A18]">3 – 4.5 Years</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#141A18]/10 pb-3">
                <dt className="text-[#4B5752]">Math, Culture &amp; Readiness</dt>
                <dd className="font-bold text-[#141A18]">4.5 – 6 Years</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#4B5752]">Campus</dt>
                <dd className="font-bold text-right text-[#141A18]">
                  {SCHOOL_INFO.address}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Pencil-Drawn 3-Step Admission Roadmap */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D96B4F]">
              3-Step Admission Roadmap
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-[#141A18]">
              From enquiry to your child&rsquo;s first morning.
            </h2>
          </div>
          <PencilSvg className="hidden sm:block w-11 h-11" />
        </div>

        <div className="relative space-y-10 pl-8 sm:pl-12 border-l-2 border-dashed border-[#141A18]/35">
          {ADMISSION_STEPS.map((item, idx) => (
            <div key={item.step} className="relative">
              <span className="absolute -left-[45px] sm:-left-[61px] top-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#141A18] bg-[#F2B728] font-serif text-base font-bold text-[#141A18]">
                {item.step}
              </span>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h3 className="font-serif text-3xl text-[#141A18]">
                    {item.title}
                  </h3>
                  {idx === ADMISSION_STEPS.length - 1 && (
                    <PaperPlaneSvg className="w-7 h-7" />
                  )}
                </div>
                <p className="text-base leading-relaxed text-[#4B5752] max-w-2xl">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Documents Checklist & Prominent Google Form CTA */}
      <section className="bg-[#F2EFE6] border-t border-[#141A18]/12 py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 rounded-2xl border border-[#141A18]/15 bg-[#FBF9F3] p-7 sm:p-10">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#182924]/70">
              Enrollment Checklist
            </span>
            <h2 className="mt-2 font-serif text-3xl text-[#182924]">
              Required Documents
            </h2>
            <div className="mt-2 h-0.5 w-12 bg-[#F2B728]" />
            <ol className="mt-6 divide-y divide-[#141A18]/15 border-y border-[#141A18]/15">
              {REQUIRED_DOCUMENTS.map((doc, idx) => (
                <li
                  key={doc}
                  className="flex items-baseline gap-4 py-4 text-base font-medium text-[#182924]"
                >
                  <span className="font-serif text-lg font-bold text-[#F2B728] tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{doc}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6 rounded-3xl border-2 border-[#141A18] bg-[#182924] text-[#FBF9F3] p-7 sm:p-10 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F2B728]">
                Ready to Begin?
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl">
                Complete the Online Registration Form.
              </h2>
              <p className="text-sm sm:text-base text-[#FBF9F3]/80 leading-relaxed">
                Open our Google Registration Form in a new tab, or call our
                Rajarhat admissions helpline to schedule a visit first.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <a
                href={ADMISSION_GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F2B728] px-7 py-4 text-sm font-bold text-[#141A18] hover:bg-[#D96B4F] hover:text-white transition-colors"
              >
                Open Google Registration Form
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SCHOOL_INFO.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="flex items-center justify-center gap-2 rounded-full border border-white/30 px-5 py-3 text-xs sm:text-sm font-bold text-white hover:bg-white/10 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#F2B728]" />
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
