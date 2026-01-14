'use client';

import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default function TermsOfService() {
  const currentYear = new Date().getFullYear();

  const sections = [
    {
      id: 'introduction',
      title: '1. Introduction',
      content: `These Terms of Service ("Terms") govern your access to and use of this website and all related services provided by Muhammad Hossain and associated entities ("we," "us," "our," or "Company"). By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.`
    },
    {
      id: 'use-license',
      title: '2. Use License',
      content: `Permission is granted to temporarily download one copy of the materials (information or software) on our website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
      
• Modifying or copying the materials
• Using the materials for any commercial purpose or for any public display
• Attempting to decompile or reverse engineer any software contained on the website
• Removing any copyright or other proprietary notations from the materials
• Transferring the materials to another person or "mirroring" the materials on any other server
• Violating any applicable laws or regulations`
    },
    {
      id: 'disclaimer',
      title: '3. Disclaimer',
      content: `The materials on our website are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights. Further, we do not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on its website or otherwise relating to such materials or on any sites linked to this site.`
    },
    {
      id: 'limitations',
      title: '4. Limitations',
      content: `In no event shall our company or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our website, even if we or our authorized representative has been notified orally or in writing of the possibility of such damage.`
    },
    {
      id: 'accuracy',
      title: '5. Accuracy of Materials',
      content: `The materials appearing on our website could include technical, typographical, or photographic errors. We do not warrant that any of the materials on our website are accurate, complete, or current. We may make changes to the materials contained on our website at any time without notice.`
    },
    {
      id: 'links',
      title: '6. Links',
      content: `We have not reviewed all of the sites linked to our website and are not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by us of the site. Use of any such linked website is at the user's own risk. If you notice any link on our website is broken or inappropriate, please contact us and inform us of the issue.`
    },
    {
      id: 'modifications',
      title: '7. Modifications',
      content: `We may revise these Terms of Service at any time without notice. By using this website, you are agreeing to be bound by the then current version of these Terms of Service. It is your responsibility to check this page periodically for updates.`
    },
    {
      id: 'user-content',
      title: '8. User-Generated Content',
      content: `If you submit any comments, feedback, or other content to our website, you grant us a non-exclusive, royalty-free, perpetual, and irrevocable right to use, reproduce, modify, and distribute such content. You warrant that you own or have the necessary rights to such content and that your submission does not violate any third-party intellectual property rights.`
    },
    {
      id: 'book-appointment',
      title: '9. Book Appointment Terms',
      content: `When booking an appointment through our "Book Appointment" feature:
      
• You agree to provide accurate and truthful information
• You must cancel or reschedule appointments with appropriate notice
• The company reserves the right to cancel appointments at its discretion
• Failure to appear for scheduled appointments may result in future booking restrictions
• All appointments are subject to availability and confirmation`
    },
    {
      id: 'intellectual-property',
      title: '10. Intellectual Property',
      content: `All content on this website, including but not limited to text, graphics, logos, images, and software, is the property of Muhammad Hossain or used with permission and is protected by international copyright laws. Unauthorized reproduction or transmission of any content is prohibited.`
    },
    {
      id: 'governing-law',
      title: '11. Governing Law',
      content: `These Terms of Service and all related documents are governed by and construed in accordance with the laws of Bangladesh, and you irrevocably submit to the exclusive jurisdiction of the courts located in Dhaka, Bangladesh.`
    },
    {
      id: 'contact',
      title: '12. Contact Information',
      content: `If you have any questions about these Terms of Service, please contact us at contact@monirhossain.com or through our contact page. We are committed to resolving any concerns you may have about our services.`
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
            Terms of Service
          </h1>
          <p className="text-slate-400 text-lg">
            Please read these terms carefully before using our website and services.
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

        {/* Additional Note */}
        <div className="mt-16 p-6 rounded-xl bg-white/5 border border-white/10">
          <h3 className="text-lg font-bold text-white mb-3">Important Notice</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            These Terms of Service were last updated on {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}. We reserve the right to modify these terms at any time. Your continued use of the website following the posting of revised Terms of Service means that you accept and agree to the changes.
          </p>
        </div>
      </div>

      {/* Navigation to Other Legal Pages */}
      <div className="max-w-4xl mx-auto px-6 lg:px-0 py-12 border-t border-white/5">
        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/privacy-policy" className="group p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 hover:border-amber-500/50 transition-all">
            <p className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">Privacy Policy</p>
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
