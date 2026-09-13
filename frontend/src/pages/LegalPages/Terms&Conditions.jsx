import React from "react";

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 lg:px-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
            RoleFit
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Terms & Conditions
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
            Please read these terms carefully before using RoleFit. By
            accessing or using our platform, you agree to be bound by these
            terms.
          </p>

          <p className="mt-4 text-sm text-slate-500">
            Last updated: August 26, 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <main className="mx-auto max-w-5xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
          {/* Table of Contents */}
          <aside className="hidden lg:block">
            <div className="sticky top-8">
              <p className="mb-4 text-sm font-semibold text-slate-900">
                On this page
              </p>

              <nav className="space-y-3 text-sm text-slate-500">
                <a href="#acceptance" className="block hover:text-blue-600">
                  Acceptance of Terms
                </a>
                <a href="#services" className="block hover:text-blue-600">
                  Our Services
                </a>
                <a href="#accounts" className="block hover:text-blue-600">
                  User Accounts
                </a>
                <a href="#content" className="block hover:text-blue-600">
                  User Content
                </a>
                <a href="#ai" className="block hover:text-blue-600">
                  AI-Generated Content
                </a>
                <a href="#acceptable-use" className="block hover:text-blue-600">
                  Acceptable Use
                </a>
                <a href="#payments" className="block hover:text-blue-600">
                  Payments & Subscriptions
                </a>
                <a href="#intellectual-property" className="block hover:text-blue-600">
                  Intellectual Property
                </a>
                <a href="#privacy" className="block hover:text-blue-600">
                  Privacy
                </a>
                <a href="#disclaimer" className="block hover:text-blue-600">
                  Disclaimer
                </a>
                <a href="#termination" className="block hover:text-blue-600">
                  Termination
                </a>
                <a href="#changes" className="block hover:text-blue-600">
                  Changes to Terms
                </a>
                <a href="#contact" className="block hover:text-blue-600">
                  Contact Us
                </a>
              </nav>
            </div>
          </aside>

          {/* Terms */}
          <article className="space-y-12 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-10">
            <section id="acceptance">
              <h2 className="text-2xl font-bold text-slate-900">
                1. Acceptance of Terms
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                By accessing or using RoleFit, you agree to comply with and be
                bound by these Terms & Conditions. If you do not agree with
                these terms, please do not use our services.
              </p>
            </section>

            <section id="services">
              <h2 className="text-2xl font-bold text-slate-900">
                2. Our Services
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                RoleFit provides tools designed to help users create,
                customize, and improve resumes based on job descriptions and
                career requirements.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                Our services may include AI-assisted resume generation,
                resume customization, job description analysis, templates,
                and related career tools.
              </p>
            </section>

            <section id="accounts">
              <h2 className="text-2xl font-bold text-slate-900">
                3. User Accounts
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Some RoleFit features may require you to create an account.
                You are responsible for providing accurate information and
                keeping your account credentials secure.
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-600">
                <li>Keep your login credentials confidential.</li>
                <li>Provide accurate and up-to-date information.</li>
                <li>Notify us if you believe your account has been compromised.</li>
                <li>You are responsible for activity performed through your account.</li>
              </ul>
            </section>

            <section id="content">
              <h2 className="text-2xl font-bold text-slate-900">
                4. User Content
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                You may provide information such as your name, education,
                professional experience, skills, projects, and job
                descriptions to use RoleFit's services.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                You retain ownership of the personal content you provide.
                However, you grant RoleFit permission to process that content
                as necessary to provide and improve the services.
              </p>
            </section>

            <section id="ai">
              <h2 className="text-2xl font-bold text-slate-900">
                5. AI-Generated Content
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                RoleFit may use artificial intelligence to generate resume
                content, suggestions, summaries, or recommendations.
              </p>

              <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-5">
                <p className="text-sm leading-6 text-blue-900">
                  <strong>Important:</strong> AI-generated content may contain
                  inaccuracies or errors. You are responsible for reviewing
                  and verifying your resume before submitting it to employers.
                </p>
              </div>
            </section>

            <section id="acceptable-use">
              <h2 className="text-2xl font-bold text-slate-900">
                6. Acceptable Use
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                You agree not to misuse RoleFit or use the platform for
                unlawful purposes.
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-600">
                <li>Attempt to gain unauthorized access to the platform.</li>
                <li>Use the service for fraudulent or illegal activities.</li>
                <li>Upload malicious software or harmful content.</li>
                <li>Interfere with or disrupt the service.</li>
                <li>Attempt to reverse engineer or abuse our systems.</li>
              </ul>
            </section>

            <section id="payments">
              <h2 className="text-2xl font-bold text-slate-900">
                7. Payments & Subscriptions
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Certain RoleFit features may be available through paid plans
                or subscriptions. Pricing and available features may change
                from time to time.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                If subscriptions are introduced, applicable billing,
                cancellation, renewal, and refund conditions will be
                communicated before purchase.
              </p>
            </section>

            <section id="intellectual-property">
              <h2 className="text-2xl font-bold text-slate-900">
                8. Intellectual Property
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                RoleFit's branding, design, software, logos, templates,
                interface, and other original materials are owned by RoleFit
                or its licensors and are protected by applicable intellectual
                property laws.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                You may not copy, modify, distribute, sell, or reproduce
                RoleFit's proprietary materials without prior permission.
              </p>
            </section>

            <section id="privacy">
              <h2 className="text-2xl font-bold text-slate-900">
                9. Privacy
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Your use of RoleFit may involve the collection and processing
                of personal information. Our Privacy Policy explains how we
                collect, use, store, and protect your information.
              </p>
            </section>

            <section id="disclaimer">
              <h2 className="text-2xl font-bold text-slate-900">
                10. Disclaimer
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                RoleFit provides career and resume tools for informational
                purposes. We do not guarantee employment, interviews,
                recruiter responses, or any specific career outcome.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                You are responsible for the accuracy of the information
                included in your resume and applications.
              </p>
            </section>

            <section id="termination">
              <h2 className="text-2xl font-bold text-slate-900">
                11. Termination
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                We may suspend or terminate access to RoleFit if you violate
                these terms, misuse the platform, or engage in activities that
                may harm the service or other users.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                You may stop using RoleFit at any time and may request account
                deletion where applicable.
              </p>
            </section>

            <section id="changes">
              <h2 className="text-2xl font-bold text-slate-900">
                12. Changes to These Terms
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                We may update these Terms & Conditions from time to time.
                Updated terms will be posted on this page with a revised
                effective date.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                Continued use of RoleFit after changes are published means
                that you accept the updated terms.
              </p>
            </section>

            <section id="contact">
              <h2 className="text-2xl font-bold text-slate-900">
                13. Contact Us
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                If you have any questions about these Terms & Conditions,
                please contact us.
              </p>

              <div className="mt-5 rounded-xl bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Email</p>
                <a
                  href="mailto:support@rolefit.com"
                  className="mt-1 inline-block font-medium text-blue-600 hover:text-blue-700"
                >
                  paramasivan.codes@gmail.com
                </a>
              </div>
            </section>
          </article>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 RoleFit. All rights reserved.</p>

          <div className="flex gap-5">
            <a href="/privacy" className="hover:text-blue-600">
              Privacy Policy
            </a>

            <a href="/terms" className="hover:text-blue-600">
              Terms & Conditions
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TermsAndConditions;