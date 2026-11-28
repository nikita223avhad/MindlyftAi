import { ArrowLeft } from 'lucide-react';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'cookies';
  onNavigate: (path: string) => void;
}

const LEGAL_COPY = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective 2026 · MindLyft AI',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you register an account or submit a collaboration inquiry, MindLyft AI collects the contact details you voluntarily provide—including your name, email address, mobile number, organisation, and project notes.',
      },
      {
        heading: 'How We Use Your Information',
        body: 'We use your account and inquiry data strictly to authenticate portal sessions, respond to project requests, coordinate product early-access communications, and improve platform reliability.',
      },
      {
        heading: 'Data Security',
        body: 'Account passwords are stored using salted cryptographic hashing and verified exclusively on our servers. We never sell or rent user data to third parties.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Effective 2026 · MindLyft AI',
    sections: [
      {
        heading: 'Use of Website & Services',
        body: 'By accessing the MindLyft AI website, product previews, or portal, you agree to use all resources lawfully and refrain from automated abuse or unauthorized access attempts.',
      },
      {
        heading: 'Upcoming Products & Roadmap',
        body: 'Products labelled Coming Soon—including EMELLOS, HRMS, CRMS, ERP, Department Monitoring System, and Sales Tracker—are showcased for informational preview and early-access inquiries.',
      },
      {
        heading: 'Intellectual Property',
        body: 'All MindLyft AI trademarks, interface designs, research descriptions, and visual materials remain the intellectual property of MindLyft AI.',
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    updated: 'Effective 2026 · MindLyft AI',
    sections: [
      {
        heading: 'Minimal Session Architecture',
        body: 'MindLyft AI minimizes browser storage. Authenticated sessions rely on in-memory Bearer authorization headers rather than persistent third-party tracking cookies.',
      },
      {
        heading: 'Essential Technical Operation',
        body: 'Only strictly necessary browser capabilities required to render interactive 3D scenes, accessibility preferences (such as reduced-motion detection), and form submissions are used.',
      },
    ],
  },
};

export function LegalPage({ type, onNavigate }: LegalPageProps) {
  const doc = LEGAL_COPY[type];

  return (
    <div className="bg-white text-[#0B0F26] pt-28 pb-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#5F37D7] hover:text-[#447FE7] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>
        <p className="text-xs font-semibold text-[#447FE7] mb-2">{doc.updated}</p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B0F26] mb-10">
          {doc.title}
        </h1>

        <div className="space-y-8">
          {doc.sections.map((sec) => (
            <section key={sec.heading} className="border-b border-[#0B0F26]/10 pb-6">
              <h2 className="font-display font-bold text-xl text-[#0B0F26] mb-2">
                {sec.heading}
              </h2>
              <p className="text-base text-[#525B7A] leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
