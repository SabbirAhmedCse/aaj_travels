import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const visaCountries = [
  {
    id: 'china',
    country: 'China',
    visaType: 'Tourist Visa (L Category)',
    processingTime: '20-25 working days',
    fee: 'BDT 7,000',
    basicDocs: [
      'All passport with 6 months validity',
      'Picture 1 copy (2X2 inch) white background without glass',
      'NID card or birth certificate',
      'Paid utility bill copy with last 3 months',
      'Bank statement (6 months) or dollar endorsement',
      'Trade license for businessman',
      'NOC for service holder or GO for government service holder',
      'Khotian for farmer',
      'School ID card copy for student',
      'Lost certificate with GD copy for lost passport',
    ],
    medicalDocs: [
      'Indian doctor appointment with VIL',
      'Previous doctor documents (original)',
    ],
    businessDocs: [
      'Company bank statement',
      'Invitation letter',
      'Cover letter',
      'Salary certificate',
      'NOC and office ID',
      'Trade license',
      'TIN and BIN',
      'Association members certificate',
      'IRC/ERC certificate',
      'Company memorandum and incorporation certificate',
      'LC copy',
    ],
    warnings: [
      'China visa requires complete supporting documents and accurate information',
      'Business and medical categories require additional certificates as listed',
    ],
  },
  {
    id: 'thailand',
    country: 'Thailand',
    visaType: 'Tourist Visa',
    processingTime: '5-10 working days',
    fee: 'BDT 8,000 (approx)',
    basicDocs: [
      'Photo 2 copies (35X45 mm) white background matte print',
      'Latest 3 passports and passport with last Thai visa',
      'Notarized translated trade license for businessman with visiting card',
      'NOC with visiting card and job ID for private service',
      'Bank statement for last 7 months with bank solvency (original) with minimum balance 70,000 per person',
      'Salary certificate and last 3 months pay slips on official letterhead pad with seal and sign for employees',
      'Letterhead pad 2 copies for businessman',
      'Original studentship certificate with student ID card',
    ],
    medicalDocs: [],
    businessDocs: [],
    warnings: [
      'Thailand visa documents should be notarized and bank solvency must be demonstrated',
      'Employees need salary certificate and pay slips on official letterhead',
    ],
  },
  {
    id: 'singapore',
    country: 'Singapore',
    visaType: 'Tourist Visa',
    processingTime: '3-5 working days',
    fee: 'BDT 5,500 (approx)',
    basicDocs: [
      'Photo 2 copies (35X45 mm) white background matte print',
      'All passports with visa',
      'Notarized translated trade license for businessman with visiting card',
      'NOC with visiting card and job ID for private service',
      'Bank statement for last 6 months with bank solvency (original) with 100,000 closing balance per person',
      'Letterhead pad 2 copies for businessman',
      'NID card or birth certificate',
      'Marriage certificate for spouse applying together',
    ],
    medicalDocs: [],
    businessDocs: [],
    warnings: [
      'Singapore visa requires complete financial proofs and business documentation when applicable',
      'Spouse applications must include marriage certificate',
    ],
  },
  {
    id: 'malaysia',
    country: 'Malaysia',
    visaType: 'Tourist Visa',
    processingTime: '3-7 working days',
    fee: 'BDT 6,000 (approx)',
    basicDocs: [
      'Photo 1 copy (35X50 mm) white background matte print',
      'All passports with visa',
      'Notarized translated trade license for businessman with visiting card',
      'NOC with visiting card and job ID for private service',
      'Bank statement for last 6 months with bank solvency (original) with 100,000 closing balance per person',
      'Letterhead pad 2 copies for businessman',
      'NID card or birth certificate',
      'COVID vaccine certificate',
      'Marriage certificate for spouse applying together',
    ],
    medicalDocs: [],
    businessDocs: [],
    warnings: [
      'Malaysia visa requires COVID vaccination proof and passport copies for all visas',
    ],
  },
  {
    id: 'japan',
    country: 'Japan',
    visaType: 'Tourist Visa',
    processingTime: '30-45 working days',
    fee: 'BDT 10,500 (approx)',
    basicDocs: [
      'Valid passport',
      'Old passport (if any)',
      'Two photos 2" x 1.4"',
      'NOC, job ID card, salary certificate and pay slips for job holder',
      'Trade license and visiting card for businessman',
      'Incorporation certificate and memorandum of article for Ltd. company',
      'Visiting card',
      'Invitation letter (if you have a guarantor)',
      'Document certifying or explaining relations to the guarantor (if you have a guarantor)',
      'Guarantee letter (if have invitation)',
      'Document certifying financial capabilities',
      'Income tax certificate for 3 years (if travel expenses are borne by applicant)',
      'Bank statement for 6 months and solvency certificate (if travel expenses are borne by applicant)',
      'Guarantee letter (if travel expenses are borne by guarantor living in Japan)',
      'Tax certificate, bank statement or income certificate (any one) (if travel expenses are borne by guarantor)',
      'Citizen registration or certificate of foreigner registration and passport copy (if guarantor bears expenses)',
    ],
    medicalDocs: [],
    businessDocs: [],
    warnings: [
      'Japan visa applicants must provide complete financial proof and guarantor documentation when required',
    ],
  },
  {
    id: 'philippines',
    country: 'Philippines',
    visaType: 'Tourist Visa',
    processingTime: '10-15 working days',
    fee: 'BDT 8,000 (approx)',
    basicDocs: [
      'Police clearance (depends on embassy)',
      'Bank solvency (company and personal)',
      'Bank statement for 6 months with minimum balance 200,000 (company and personal)',
      'TIN certificate (company and personal)',
      'Trade license (English translated notarized)',
      'NOC and office ID for employees',
      'Two copies of photo 2" x 2" (white background and without glasses)',
      'Invitation letter and photo ID card or passport copy of signatories',
      'Forwarding letter from company to visa officer',
      'Passport valid for not less than 9 months',
      'Passport photocopy and originals',
      'NID card',
    ],
    medicalDocs: [],
    businessDocs: [],
    warnings: [
      'Philippines visa applicants should include both personal and company financial proofs when required',
    ],
  },
  {
    id: 'indonesia',
    country: 'Indonesia',
    visaType: 'Tourist Visa',
    processingTime: '5-10 working days',
    fee: 'BDT 6,000 (approx)',
    basicDocs: [
      'Passport with validity at least 07 months',
      'Lab print 2 copies of photo (35 x 45 mm)',
      'Last 6 months bank statement with solvency (minimum 200,000+ balance)',
      'Company visiting card and NOC for job holders',
      'Trade licence with English notary if businessman',
      'Student ID card for child or NOC from school/college',
      'Birth certificate for child',
      'NID card and vaccine certificate',
      'TIN certificate',
      'Health insurance',
    ],
    medicalDocs: [],
    businessDocs: [],
    warnings: [
      'Indonesia visa requires bank solvency and notarized business documents',
      'Children require birth certificate and student documents',
    ],
  },
  {
    id: 'myanmar',
    country: 'Myanmar',
    visaType: 'Tourist Visa',
    processingTime: '3-7 working days',
    fee: 'BDT 5,500 (approx)',
    basicDocs: [
      'Passport',
      'Photo',
      'NID',
      'Vaccine certificate',
    ],
    medicalDocs: [],
    businessDocs: [],
    warnings: [
      'Myanmar visa requires passport, photo, NID, and vaccine certificate',
    ],
  },
  {
    id: 'pakistan',
    country: 'Pakistan',
    visaType: 'Tourist Visa',
    processingTime: '7-12 working days',
    fee: 'BDT 7,500 (approx)',
    basicDocs: [
      'Photograph (passport size)',
      'Passport',
      'Bank statement for 6 months',
      'Utility bill copy',
      'NID card',
      'Nikka nama or marriage certificate',
      'COVID certificate',
      'Profession documents (NOC or trade license)',
      'Job ID and visiting card',
    ],
    medicalDocs: [],
    businessDocs: [],
    warnings: [
      'Pakistan visa applicants should provide marriage, profession, and financial documents when applicable',
    ],
  },
  {
    id: 'south-korea',
    country: 'South Korea',
    visaType: 'Tourist Visa',
    processingTime: '10-15 working days',
    fee: 'BDT 9,500 (approx)',
    basicDocs: [
      'One color passport size photo taken within last 6 months',
      'Passport with minimum validity of 6 months',
      'Cover or forwarding letter of applicant',
      'Tour itinerary (detailed tour plan in Korea)',
      'Personal bank statement and bank solvency certificate (last minimum 6 months)',
      'Applicant’s company certificate of corporate or trade license if available (within last 1 year)',
      'Applicant’s income tax certificate',
      'Employment certificate issued from applicant’s company if available',
      'Recommendation letter issued by institute if applicant is a student',
      'Invitation letter & affidavit of support notarized if available',
      'Covid-19 vaccination completed certificate',
    ],
    medicalDocs: [],
    businessDocs: [],
    warnings: [
      'South Korea visa may require additional student or guarantor documents when available',
    ],
  },
];

export default function VisaPage({ onBack }) {
  const [activeVisa, setActiveVisa] = useState('hongkong');

  return (
    <section className="bg-gray-50 py-12 w-full">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 font-medium"
        >
          ← Back to home
        </button>

        <div className="mt-8 rounded-[34px] bg-white border border-gray-200 shadow-sm p-8">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-amber-500 font-semibold">
                Consular Matrix
              </p>
              <h1 className="mt-4 text-4xl font-bold text-gray-900 sm:text-5xl">
                Requirements & Visa Specifications
              </h1>
              <p className="mt-4 max-w-2xl text-sm sm:text-base text-gray-600 leading-7">
                Select a target territory to view processing durations, financial structures, and legal compliance workflows.
              </p>
            </div>

            <div className="rounded-[28px] border border-gray-200 bg-gray-50 p-6">
              <p className="text-sm font-semibold text-gray-900">How it works</p>
              <ul className="mt-4 space-y-3 text-sm text-gray-600">
                <li>Choose a country from the list.</li>
                <li>Open the panel to review visa type, fees, and processing time.</li>
                <li>Follow the dossier and consular warnings before submission.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {visaCountries.map((visa) => {
            const isOpen = activeVisa === visa.id;
            return (
              <div key={visa.id} className="rounded-[32px] border border-gray-200 bg-white shadow-sm overflow-hidden">
                <button
                  type="button"
                  onClick={() => setActiveVisa(isOpen ? null : visa.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 font-semibold text-base">
                      {visa.country.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-gray-900">{visa.country}</p>
                      <p className="text-xs uppercase tracking-[0.28em] text-gray-500">
                        {visa.visaType}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <span className="hidden sm:inline">Open details</span>
                    {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-gray-200 bg-gray-50 p-6">
                    <div className="grid gap-6">
                      <div className="rounded-[28px] bg-white p-6 shadow-sm border border-gray-200 w-full">
                        {/* <div className="grid gap-4 sm:grid-cols-3">
                          <div className="rounded-3xl bg-amber-50 p-4">
                            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 font-semibold">Visa Type</p>
                            <p className="mt-2 text-sm font-semibold text-gray-900">{visa.visaType}</p>
                          </div>
                          <div className="rounded-3xl bg-amber-50 p-4">
                            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 font-semibold">Processing Time</p>
                            <p className="mt-2 text-sm font-semibold text-gray-900">{visa.processingTime}</p>
                          </div>
                          <div className="rounded-3xl bg-amber-50 p-4">
                            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 font-semibold">Processing Fee</p>
                            <p className="mt-2 text-sm font-semibold text-gray-900">{visa.fee}</p>
                          </div>
                        </div> */}

                        <div className="mt-6">
                          <h2 className="text-lg font-semibold text-gray-900 mb-3">BASIC DOCUMENTS</h2>
                          <ul className="space-y-3 text-sm text-gray-600">
                            {visa.basicDocs.map((item) => (
                              <li key={item} className="flex gap-3">
                                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-amber-500" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {visa.medicalDocs?.length > 0 && (
                          <div className="mt-8">
                            <h2 className="text-lg font-semibold text-gray-900 mb-3">Documents Needed for Medical</h2>
                            <ul className="space-y-3 text-sm text-gray-600">
                              {visa.medicalDocs.map((item) => (
                                <li key={item} className="flex gap-3">
                                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-amber-500" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {visa.businessDocs?.length > 0 && (
                          <div className="mt-8">
                            <h2 className="text-lg font-semibold text-gray-900 mb-3">Documents Needed for Business Owners</h2>
                            <ul className="space-y-3 text-sm text-gray-600">
                              {visa.businessDocs.map((item) => (
                                <li key={item} className="flex gap-3">
                                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-amber-500" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
