import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import chinaSkyline from '../assets/china-city-skyline-famous-landmarks-in-china-vector.jpg';

const visaContent = {
  title: 'Chinese Visa Application Service Center Bangladesh',
  intro: 'Get your China visa from Bangladesh approved faster with Obokash. Full support for Chinese visa application service center Bangladesh submission. (Applicable for Bangladeshi Applicants)',
  common: [
    'Passport at least 6 months validity from the date of entry in CHINA, with minimum two blank pages. (With all previous passports if any).',
    'If the previous passport has been lost, then a GD copy is mandatory. If you have ever changed your name or any information on your passport before, you will need an affidavit from MOFA.',
    'Photo 2 copies recent (white background with matt paper, lab print) photo size 35×45 mm. Sunglasses, cap, T-shirt and white dress not allowed; woman must show her ear and forehead.',
    'Bank statements at least 06 months must be original copy & bank solvency must be original copy (original bank seal and signature) balance at least per person 3 lac.',
    'TIN Certificate',
    'Income Tax Certificate and returns for the last year (if available).',
    'The married person must have a Nikah Nama / Marriage Certificate (English with notary).',
    'Confirm Air Ticket',
  ],
  medical: [
    'Valid Passport',
    'Recent Photo (48mm × 33mm)',
    'Latest Medical Report',
    'Bank Statement & Solvency Certificate (Minimum Balance: 10,00,000 BDT)',
  ],
  professions: [
    {
      title: 'For Business Owners',
      items: [
        'Updated trade license with Notary & Translation. (Must have original Bangla copy with QR code).',
        'Certificate of incorporation and updated memorandum of articles (shareholder pages).',
        'Latest business bank statements with solvency certificates last six months. (If available).',
        'Visiting card.',
        'BIN certificate of company.',
        'Income Tax certificate and returns for the last 3 years.',
        'Business pad/company letterhead pad blank page 2 copy.',
      ],
    },
    {
      title: 'For Employees',
      items: [
        'No Objection Certificate (NOC) with inviter name, passport number, contact number, purpose of visit, dates, expense responsibility.',
        'A copy of office ID card (both sides).',
        'Salary slips or certificates for last two months.',
        'Visiting card.',
        'Government order for the official passport holder.',
        'If the company bears all the expenses, an authorization letter from the company is required.',
      ],
    },
    {
      title: 'For Doctors',
      items: [
        'BMDC certificate (Notary).',
        'Visiting card.',
        'Prescription pad 2 copy.',
        'NOC from hospital specifying travel date.',
        'Government doctors should have GO (original copy).',
        'Practicing doctors should have a prescription pad.',
      ],
    },
    {
      title: 'For Retired Applicants',
      items: [
        'Copy of the retirement certificate (English with notary).',
        'LPR documents (if applicable).',
        'Pension book.',
      ],
    },
    {
      title: 'For Advocates',
      items: [
        'BAR council certificate (Notary).',
        'Visiting card.',
      ],
    },
    {
      title: 'For Students',
      items: [
        'Student ID card.',
        'Leave certificate/holiday certificate letter from school/college/university (Original copy).',
        'Parents are responsible later (if traveling alone).',
        'Parents\' bank statements and solvency last six months (if travel alone).',
        'NID/birth certificate.',
      ],
    },
  ],
  fees: [
    { type: 'Single Entry', price: 'BDT 9,000', note: 'Without Interview' },
    { type: 'Single Entry', price: 'BDT 10,000', note: 'With Interview' },
    { type: 'Double Entry', price: 'BDT 12,000' },
    { type: 'Multiple Entry', price: 'BDT 15,000' },
  ],
};

export default function ChinaSection() {
  return (
    <section className="relative bg-[#eef4ff] py-10 sm:py-14">
      <div className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_60%)] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-[0_30px_70px_rgba(15,23,42,0.08)]">
          <div
            className="relative h-72 sm:h-96 bg-cover bg-center"
            style={{ backgroundImage: `url(${chinaSkyline})` }}
          >
            <div className="absolute inset-0 bg-slate-950/30" />

          </div>
          <div className="bg-[#ff0000] py-4 sm:py-5 text-center">
            <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-wide text-white">
              China Visa
            </h2>
          </div>

          <div className="grid gap-6  p-6 sm:p-8 lg:p-10">

            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-50">
              <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-red-500/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />

              <div className="relative flex flex-col items-start gap-5 px-6 py-10 sm:px-10 sm:py-14 lg:px-16">
                <span className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-slate-600 shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                  Best China Visa Service From Bangladesh
                </span>

                <h2 className="max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.15] tracking-tight text-slate-950">
                  Chinese Visa Application{' '}
                  <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
                    Service Center
                  </span>{' '}
                  Bangladesh
                </h2>

                <span className="h-px w-24 bg-gradient-to-r from-red-500 to-transparent" />

                <p className="max-w-3xl text-sm sm:text-base leading-7 text-slate-600">
                  Get your China visa from Bangladesh approved faster with Aaj Travels. We will support for Chinese visa application service center Bangladesh submission. <span className="text-slate-500">(Applicable for Bangladeshi applicants).</span>
                </p>
              </div>
            </div>

            <div className="space-y-12">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-500">China Visa Details</p>
                    <h3 className="mt-2 text-2xl font-semibold text-slate-950">Common Required Documents</h3>
                  </div>
                  <div className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                    For All Applicants
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="text-lg font-semibold text-slate-950">Common Required Documents (For All Applicants)</h4>
                  <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-slate-700">
                    {visaContent.common.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ol>
                </div>

                <div className="mt-8 space-y-4">
                  <h4 className="text-lg font-semibold text-slate-950">China Medical Visa — Required Documents</h4>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-slate-700">
                    {visaContent.medical.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 space-y-6">
                  <h4 className="text-lg font-semibold text-slate-950">Profession Based Additional Documents</h4>
                  {visaContent.professions.map((section, sectionIndex) => (
                    <div key={sectionIndex} className="space-y-3 rounded-3xl bg-white p-4 shadow-sm">
                      <h5 className="text-sm font-semibold text-slate-900">{section.title}</h5>
                      <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-slate-700">
                        {section.items.map((item, itemIndex) => (
                          <li key={itemIndex}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h4 className="text-lg font-semibold text-slate-950">Visa Processing Fees</h4>
                    <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-red-600">
                      Service Charge
                    </span>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {visaContent.fees.map((fee, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{fee.type}</p>
                          {fee.note && (
                            <p className="mt-0.5 text-xs text-slate-500">{fee.note}</p>
                          )}
                        </div>
                        <p className="whitespace-nowrap text-base font-bold text-red-600">{fee.price}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
