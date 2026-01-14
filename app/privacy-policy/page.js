'use client';

import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  const currentYear = new Date().getFullYear();

  const sections = [
    {
      id: 'introduction',
      title: '1. Introduction',
      content: `This Privacy Policy explains how Muhammad Hossain and associated entities ("we," "us," "our," or "Company") collect, use, disclose, and safeguard your information when you visit our website. Please read this privacy policy carefully. If you do not agree with our policies and practices, please do not use our website.`
    },
    {
      id: 'information-we-collect',
      title: '2. Information We Collect',
      content: `We collect information in various ways, including:

• Personal Information You Provide: When you book an appointment, subscribe to our newsletter, or contact us, we collect information such as your name, email address, phone number, and any other details you voluntarily provide.

• Automatically Collected Information: When you visit our website, we automatically collect certain information about your device, including IP address, browser type, operating system, and pages visited.

• Cookies and Tracking Technologies: We use cookies, web beacons, and similar tracking technologies to enhance your experience and gather analytics about site usage.`
    },
    {
      id: 'use-of-information',
      title: '3. Use of Your Information',
      content: `We use the information we collect for the following purposes:

• To provide, maintain, and improve our website and services
• To process appointment bookings and respond to your inquiries
• To send you promotional materials and newsletters (with your consent)
• To monitor and analyze usage patterns and trends
• To detect, prevent, and address technical issues and fraud
• To comply with applicable laws and regulations
• To enforce our Terms of Service and other agreements`
    },
    {
      id: 'information-sharing',
      title: '4. Disclosure of Your Information',
      content: `We do not sell, trade, or rent your personal information to third parties. However, we may share your information in the following circumstances:

• Service Providers: We may share information with trusted service providers who assist us in operating our website and conducting business.

• Legal Requirements: We may disclose information when required by law or in response to legal requests.

• Business Transfers: If our company is involved in a merger, acquisition, or asset sale, your information may be transferred as part of that transaction.

• Your Consent: We may share information with your explicit consent for specific purposes.`
    },
    {
      id: 'data-security',
      title: '5. Data Security',
      content: `We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, and destruction. However, no method of transmission over the Internet is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.`
    },
    {
      id: 'cookies-policy',
      title: '6. Cookies and Tracking Technologies',
      content: `Our website uses cookies to enhance your user experience. Cookies are small files stored on your device that help us remember your preferences and understand how you use our website. You can control cookies through your browser settings. However, disabling cookies may affect your ability to use certain features of our website. For more information, please refer to our Cookie Policy.`
    },
    {
      id: 'third-party-links',
      title: '7. Third-Party Links',
      content: `Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to review the privacy policies of any third-party websites before providing your information. Your use of third-party websites is subject to their respective privacy policies.`
    },
    {
      id: 'children-privacy',
      title: '8. Children\'s Privacy',
      content: `Our website is not intended for children under the age of 13. We do not knowingly collect personal information from children. If we become aware that we have collected information from a child without parental consent, we will take steps to delete such information promptly. If you believe we have collected information from a child, please contact us immediately.`
    },
    {
      id: 'appointment-data',
      title: '9. Appointment Booking Information',
      content: `When you book an appointment through our website, we collect your personal information to schedule and manage the appointment. This information includes:

• Your full name and contact details
• Preferred appointment date and time
• Any specific requests or notes regarding your appointment
• Payment information (if applicable)

This information is used solely for appointment management and will be retained for record-keeping purposes. You have the right to access, modify, or delete your appointment information at any time.`
    },
    {
      id: 'newsletter-subscription',
      title: '10. Newsletter Subscription',
      content: `When you subscribe to our newsletter, we collect your email address to send you updates about leadership, business insights, and exclusive content. You can unsubscribe at any time by clicking the unsubscribe link in any newsletter email. We will not share your email address with third parties without your consent.`
    },
    {
      id: 'your-rights',
      title: '11. Your Privacy Rights',
      content: `Depending on your jurisdiction, you may have the following rights:

• Right to Access: You can request access to the personal information we hold about you.

• Right to Rectification: You can request correction of inaccurate or incomplete information.

• Right to Erasure: You can request deletion of your personal information, subject to legal obligations.

• Right to Object: You can object to the processing of your information for certain purposes.

• Data Portability: You can request your information in a portable format.

To exercise any of these rights, please contact us using the information provided below.`
    },
    {
      id: 'retention-policy',
      title: '12. Data Retention',
      content: `We retain personal information only for as long as necessary to fulfill the purposes for which it was collected, unless a longer retention period is required by law. Once the purpose has been fulfilled, we will securely delete or anonymize your information.`
    },
    {
      id: 'policy-changes',
      title: '13. Changes to This Privacy Policy',
      content: `We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. We will notify you of any significant changes by posting the updated policy on our website and updating the "Last Updated" date. Your continued use of the website following the posting of revisions constitutes your acceptance of the updated policy.`
    },
    {
      id: 'contact-us',
      title: '14. Contact Us',
      content: `If you have questions or concerns about this Privacy Policy or our privacy practices, please contact us at:

Email: contact@monirhossain.com
Phone: +880 1234 567890
Address: Dhaka, Bangladesh

We are committed to protecting your privacy and responding to your inquiries promptly.`
    }
  ];

  return (
    <main className="min-h-screen bg-[#050810] text-slate-300">
      {/* Header Section */}
      <div className="relative overflow-hidden border-b border-white/5">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto px-6 lg:px-0 py-20 relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-amber-500 transition-colors mb-8">
            <ChevronLeft className="w-4 h-4" />
            <span className="text-sm">Back to Home</span>
          </Link>
          
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tighter text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-slate-400 text-lg">
            Learn how we protect and handle your personal information.
          </p>
          <p className="text-xs text-slate-500 mt-6">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-6 lg:px-0 py-20">
        <div className="space-y-12">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-20">
              <h2 className="text-2xl font-bold text-white mb-4">{section.title}</h2>
              <p className="text-slate-400 leading-relaxed whitespace-pre-line">
                {section.content}
              </p>
            </section>
          ))}
        </div>

        {/* Important Notice */}
        <div className="mt-16 p-6 rounded-xl bg-white/5 border border-white/10">
          <h3 className="text-lg font-bold text-white mb-3">Your Privacy Matters</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            We take your privacy seriously and are committed to being transparent about how we collect and use your information. If you have any concerns or would like to exercise your privacy rights, please don't hesitate to contact us using the information provided in Section 14.
          </p>
        </div>
      </div>

      {/* Navigation to Other Legal Pages */}
      <div className="max-w-4xl mx-auto px-6 lg:px-0 py-12 border-t border-white/5">
        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/terms-of-service" className="group p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 hover:border-amber-500/50 transition-all">
            <p className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">Terms of Service</p>
          </Link>
          <Link href="/cookie-policy" className="group p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 hover:border-amber-500/50 transition-all">
            <p className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">Cookie Policy</p>
          </Link>
          <Link href="/disclaimer" className="group p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 hover:border-amber-500/50 transition-all">
            <p className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">Disclaimer</p>
          </Link>
        </div>
      </div>
    </main>
  );
}
