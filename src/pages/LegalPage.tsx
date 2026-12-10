import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { usePageMeta } from '../hooks/usePageMeta';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy';

  usePageMeta({
    title: isPrivacy
      ? 'Privacy Policy | Jangalmahal Digital Academy'
      : 'Terms & Conditions | Jangalmahal Digital Academy',
    description: isPrivacy
      ? 'Privacy Policy explaining how Jangalmahal Digital Academy (JDA) handles admission enquiry information.'
      : 'Terms and Conditions for using the Jangalmahal Digital Academy website and admission enquiry services.',
  });

  return (
    <div>
      <PageHeroBanner
        kicker="Legal & Policies"
        title={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        subtitle={`${siteConfig.brandName} (${siteConfig.shortName}) · ${siteConfig.locationShort}`}
        topSlot={
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A1AA] hover:text-[#FF8A00] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to Home
          </Link>
        }
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 text-[15px] text-[#52525B] leading-relaxed">
            {isPrivacy ? (
              <>
                <div className="space-y-2.5">
                  <h2 className="text-lg font-bold text-[#111318]">
                    1. Information Collected Through Admission Enquiries
                  </h2>
                  <p>
                    When you submit an admission enquiry through the {siteConfig.brandName}{' '}
                    website, we collect only the details you voluntarily provide—such as student
                    name, parent or guardian name, mobile number, optional email address,
                    educational qualification, course of interest, and your message.
                  </p>
                </div>
                <div className="space-y-2.5">
                  <h2 className="text-lg font-bold text-[#111318]">2. Purpose of Use</h2>
                  <p>
                    Enquiry details are used strictly to respond to your request for course
                    information, batch timings, fee structure, and admission counselling. We do not
                    sell or rent student or guardian contact information to third parties.
                  </p>
                </div>
                <div className="space-y-2.5">
                  <h2 className="text-lg font-bold text-[#111318]">
                    3. Data Storage &amp; Access Control
                  </h2>
                  <p>
                    Submitted enquiry records are stored securely with restricted administrative
                    access so only authorized academy staff can review and respond to admission
                    enquiries.
                  </p>
                </div>
                <div className="space-y-2.5">
                  <h2 className="text-lg font-bold text-[#111318]">4. Contact &amp; Updates</h2>
                  <p>
                    If you wish to correct or remove your enquiry details, please reach out through
                    the{' '}
                    <Link
                      to="/contact"
                      className="text-[#111318] font-medium underline hover:text-[#FF8A00]"
                    >
                      Admission &amp; Contact page
                    </Link>
                    .
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-2.5">
                  <h2 className="text-lg font-bold text-[#111318]">1. Informational Purpose</h2>
                  <p>
                    This website provides general information about learning programs, educational
                    philosophy, and admission enquiry procedures at {siteConfig.brandName},
                    Jhargram, West Bengal.
                  </p>
                </div>
                <div className="space-y-2.5">
                  <h2 className="text-lg font-bold text-[#111318]">
                    2. Course Details, Fees &amp; Schedules
                  </h2>
                  <p>
                    Where program fees, durations, syllabi, or certificate details are marked as
                    subject to confirmation, final official terms are provided directly by the
                    academy during admission counselling and enrollment.
                  </p>
                </div>
                <div className="space-y-2.5">
                  <h2 className="text-lg font-bold text-[#111318]">3. Educational Commitment</h2>
                  <p>
                    {siteConfig.brandName} is a technology education institute dedicated to
                    teaching computer skills, Artificial Intelligence literacy, and digital skills.
                    Submitting an online enquiry does not constitute automatic admission until
                    confirmed by the academy.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
