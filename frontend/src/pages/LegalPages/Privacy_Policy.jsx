import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 lg:px-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
            RoleFit
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
            Your privacy matters to us. This Privacy Policy explains how
            RoleFit collects, uses, stores, and protects your information
            when you use our platform.
          </p>

          <p className="mt-4 text-sm text-slate-500">
            Last updated: August 26, 2026
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[220px_1fr]">

          {/* Table of Contents */}
          <aside className="hidden lg:block">
            <div className="sticky top-8">
              <p className="mb-4 text-sm font-semibold text-slate-900">
                On this page
              </p>

              <nav className="space-y-3 text-sm text-slate-500">
                <a href="#information" className="block hover:text-blue-600">
                  Information We Collect
                </a>

                <a href="#usage" className="block hover:text-blue-600">
                  How We Use Information
                </a>

                <a href="#ai" className="block hover:text-blue-600">
                  AI Processing
                </a>

                <a href="#sharing" className="block hover:text-blue-600">
                  Information Sharing
                </a>

                <a href="#storage" className="block hover:text-blue-600">
                  Data Storage & Security
                </a>

                <a href="#cookies" className="block hover:text-blue-600">
                  Cookies & Tracking
                </a>

                <a href="#third-party" className="block hover:text-blue-600">
                  Third-Party Services
                </a>

                <a href="#retention" className="block hover:text-blue-600">
                  Data Retention
                </a>

                <a href="#rights" className="block hover:text-blue-600">
                  Your Rights
                </a>

                <a href="#children" className="block hover:text-blue-600">
                  Children's Privacy
                </a>

                <a href="#changes" className="block hover:text-blue-600">
                  Changes to Policy
                </a>

                <a href="#contact" className="block hover:text-blue-600">
                  Contact Us
                </a>
              </nav>
            </div>
          </aside>

          {/* Privacy Policy */}
          <article className="space-y-12 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-10">

            {/* 1 */}
            <section id="information">
              <h2 className="text-2xl font-bold text-slate-900">
                1. Information We Collect
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                When you use RoleFit, we may collect information that you
                voluntarily provide as well as certain technical information
                generated when you interact with our platform.
              </p>

              <h3 className="mt-6 text-lg font-semibold text-slate-900">
                Account Information
              </h3>

              <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-slate-600">
                <li>Name</li>
                <li>Email address</li>
                <li>Password or authentication credentials</li>
                <li>Profile information</li>
              </ul>

              <h3 className="mt-6 text-lg font-semibold text-slate-900">
                Resume Information
              </h3>

              <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-slate-600">
                <li>Education details</li>
                <li>Work experience</li>
                <li>Skills</li>
                <li>Projects</li>
                <li>Certifications</li>
                <li>Professional summary</li>
                <li>Other information you choose to include in your resume</li>
              </ul>

              <h3 className="mt-6 text-lg font-semibold text-slate-900">
                Job Information
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                We may collect job descriptions, job titles, company names,
                requirements, and related information that you provide to
                customize your resume.
              </p>

              <h3 className="mt-6 text-lg font-semibold text-slate-900">
                Technical Information
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                We may automatically collect information such as browser type,
                device information, IP address, operating system, and usage
                information to maintain and improve our services.
              </p>
            </section>

            {/* 2 */}
            <section id="usage">
              <h2 className="text-2xl font-bold text-slate-900">
                2. How We Use Your Information
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                We use the information we collect for purposes including:
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-600">
                <li>Creating and managing your RoleFit account.</li>
                <li>Generating and customizing resumes.</li>
                <li>Analyzing job descriptions.</li>
                <li>Providing AI-powered recommendations.</li>
                <li>Improving our products and services.</li>
                <li>Providing customer support.</li>
                <li>Detecting fraud, abuse, and security threats.</li>
                <li>Communicating important service-related updates.</li>
                <li>Processing payments where applicable.</li>
              </ul>
            </section>

            {/* 3 */}
            <section id="ai">
              <h2 className="text-2xl font-bold text-slate-900">
                3. AI Processing
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                RoleFit may use artificial intelligence and machine learning
                technologies to analyze job descriptions and generate or
                improve resume content.
              </p>

              <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-5">
                <p className="text-sm leading-6 text-blue-900">
                  Your resume and job-related information may be processed by
                  AI systems to provide the requested features. We aim to use
                  appropriate safeguards when handling information submitted
                  through our platform.
                </p>
              </div>

              <p className="mt-5 leading-7 text-slate-600">
                We do not intentionally use your personal information to make
                decisions about your eligibility for employment or other
                opportunities.
              </p>
            </section>

            {/* 4 */}
            <section id="sharing">
              <h2 className="text-2xl font-bold text-slate-900">
                4. Information Sharing
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                We do not sell your personal information. We may share
                information with trusted service providers when necessary to
                operate RoleFit and provide requested functionality.
              </p>

              <h3 className="mt-6 text-lg font-semibold text-slate-900">
                Service Providers
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                These providers may support services such as hosting,
                databases, authentication, analytics, email delivery,
                payments, cloud storage, and AI processing.
              </p>

              <h3 className="mt-6 text-lg font-semibold text-slate-900">
                Legal Requirements
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                We may disclose information when required by law, legal
                process, court order, or to protect the rights, safety, and
                security of RoleFit, our users, or others.
              </p>
            </section>

            {/* 5 */}
            <section id="storage">
              <h2 className="text-2xl font-bold text-slate-900">
                5. Data Storage & Security
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                We take reasonable technical and organizational measures to
                protect your information against unauthorized access,
                alteration, disclosure, or destruction.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                However, no internet-based service can guarantee absolute
                security. You should use a strong password and avoid sharing
                your account credentials with others.
              </p>
            </section>

            {/* 6 */}
            <section id="cookies">
              <h2 className="text-2xl font-bold text-slate-900">
                6. Cookies & Tracking Technologies
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                RoleFit may use cookies and similar technologies to maintain
                sessions, remember preferences, understand how users interact
                with the platform, and improve the overall experience.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                You may be able to control cookies through your browser
                settings. Disabling certain cookies may affect some features
                of the platform.
              </p>
            </section>

            {/* 7 */}
            <section id="third-party">
              <h2 className="text-2xl font-bold text-slate-900">
                7. Third-Party Services
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                RoleFit may integrate with third-party services to provide
                certain functionality. These services may include hosting,
                authentication, analytics, payment processing, email delivery,
                cloud storage, and AI providers.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                Third-party providers operate under their own privacy policies
                and terms. We encourage you to review their policies when
                using services that interact with RoleFit.
              </p>
            </section>

            {/* 8 */}
            <section id="retention">
              <h2 className="text-2xl font-bold text-slate-900">
                8. Data Retention
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                We retain your information for as long as reasonably necessary
                to provide our services, maintain your account, comply with
                legal obligations, resolve disputes, and enforce our
                agreements.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                When information is no longer required, we may delete or
                anonymize it in accordance with our internal policies.
              </p>
            </section>

            {/* 9 */}
            <section id="rights">
              <h2 className="text-2xl font-bold text-slate-900">
                9. Your Privacy Rights
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Depending on your location and applicable law, you may have
                rights regarding your personal information, including:
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-600">
                <li>Accessing your personal information.</li>
                <li>Requesting correction of inaccurate information.</li>
                <li>Requesting deletion of your information.</li>
                <li>Requesting a copy of certain information.</li>
                <li>Objecting to or restricting certain processing.</li>
                <li>Withdrawing consent where applicable.</li>
              </ul>

              <p className="mt-5 leading-7 text-slate-600">
                To make a privacy-related request, please contact us using the
                details provided below.
              </p>
            </section>

            {/* 10 */}
            <section id="children">
              <h2 className="text-2xl font-bold text-slate-900">
                10. Children's Privacy
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                RoleFit is not intended for children who are below the minimum
                age required to use the service under applicable law.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                We do not knowingly collect personal information from children
                in violation of applicable privacy laws.
              </p>
            </section>

            {/* 11 */}
            <section id="changes">
              <h2 className="text-2xl font-bold text-slate-900">
                11. Changes to This Privacy Policy
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                We may update this Privacy Policy from time to time to reflect
                changes in our services, technology, or legal requirements.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                When we make changes, we will update the "Last updated" date
                displayed at the top of this page.
              </p>
            </section>

            {/* 12 */}
            <section id="contact">
              <h2 className="text-2xl font-bold text-slate-900">
                12. Contact Us
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                If you have questions about this Privacy Policy or want to
                exercise your privacy rights, please contact us.
              </p>

              <div className="mt-5 rounded-xl bg-slate-50 p-5">
                <p className="text-sm text-slate-500">
                  Privacy & Support
                </p>

                <a
                  href="mailto:privacy@rolefit.com"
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
            <a
              href="/privacy"
              className="hover:text-blue-600"
            >
              Privacy Policy
            </a>

            <a
              href="/terms"
              className="hover:text-blue-600"
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PrivacyPolicy;