import React from "react";

const CookiePolicy = () => {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <div className="mx-auto max-w-4xl px-6 py-16">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            Cookie Policy
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Last updated: September 13, 2026
          </p>
        </div>

        {/* Introduction */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            1. Introduction
          </h2>

          <p className="leading-7 text-gray-600">
            This Cookie Policy explains how RoleFit ("RoleFit", "we", "us",
            or "our") uses cookies and similar technologies when you visit or
            use our website and services.
          </p>

          <p className="mt-4 leading-7 text-gray-600">
            We use cookies primarily to provide essential website functionality,
            maintain secure user sessions, remember preferences, and improve
            the reliability of our services.
          </p>

          <p className="mt-4 leading-7 text-gray-600">
            This Cookie Policy should be read together with our Privacy Policy
            and Terms & Conditions.
          </p>
        </section>

        {/* What are cookies */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            2. What Are Cookies?
          </h2>

          <p className="leading-7 text-gray-600">
            Cookies are small text files stored on your device when you visit
            a website. They allow websites to remember information about your
            visit and help provide a better and more secure experience.
          </p>

          <p className="mt-4 leading-7 text-gray-600">
            Similar technologies, such as local storage and session storage,
            may also be used for certain website functionality.
          </p>
        </section>

        {/* How we use cookies */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            3. How We Use Cookies
          </h2>

          <p className="mb-4 leading-7 text-gray-600">
            RoleFit may use cookies and similar technologies for the following
            purposes:
          </p>

          <ul className="list-disc space-y-3 pl-6 text-gray-600">
            <li>
              <strong>Authentication:</strong> To keep you signed in and
              maintain your authenticated session.
            </li>

            <li>
              <strong>Security:</strong> To help protect accounts and prevent
              unauthorized access or suspicious activity.
            </li>

            <li>
              <strong>Preferences:</strong> To remember certain settings or
              preferences you choose while using RoleFit.
            </li>

            <li>
              <strong>Website functionality:</strong> To ensure important
              features of the platform work correctly.
            </li>

            <li>
              <strong>Performance:</strong> If analytics tools are introduced,
              they may be used to understand how users interact with our
              website and improve the service.
            </li>
          </ul>
        </section>

        {/* Types */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            4. Types of Cookies We Use
          </h2>

          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full min-w-150 text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-5 py-4 font-semibold text-gray-900">
                    Type
                  </th>
                  <th className="px-5 py-4 font-semibold text-gray-900">
                    Purpose
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-5 py-4 font-medium text-gray-900">
                    Essential
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    Required for authentication, security, sessions, and core
                    website functionality.
                  </td>
                </tr>

                <tr>
                  <td className="px-5 py-4 font-medium text-gray-900">
                    Functional
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    Used to remember user preferences and improve the user
                    experience.
                  </td>
                </tr>

                <tr>
                  <td className="px-5 py-4 font-medium text-gray-900">
                    Analytics
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    May be used to understand website usage and improve
                    performance, if analytics services are enabled.
                  </td>
                </tr>

                <tr>
                  <td className="px-5 py-4 font-medium text-gray-900">
                    Marketing
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    We do not currently use cookies for targeted advertising or
                    marketing purposes.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Authentication cookies */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            5. Authentication Cookies
          </h2>

          <p className="leading-7 text-gray-600">
            When you sign in to RoleFit, we may use secure cookies to maintain
            your authentication session. These cookies help us recognize your
            authenticated session and allow you to access protected features
            of the platform.
          </p>

          <p className="mt-4 leading-7 text-gray-600">
            Authentication cookies are essential to providing account-based
            functionality and may not be disabled while using features that
            require authentication.
          </p>
        </section>

        {/* Third party */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            6. Third-Party Services
          </h2>

          <p className="leading-7 text-gray-600">
            RoleFit may use third-party services to provide certain
            functionality, such as authentication, hosting, security,
            analytics, or other platform services.
          </p>

          <p className="mt-4 leading-7 text-gray-600">
            These third-party services may use cookies or similar technologies
            in accordance with their own privacy policies and terms.
          </p>

          <p className="mt-4 leading-7 text-gray-600">
            We do not sell your personal information through cookies.
          </p>
        </section>

        {/* Cookie control */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            7. Managing Cookies
          </h2>

          <p className="leading-7 text-gray-600">
            You can control or delete cookies through your browser settings.
            Most browsers allow you to block or delete cookies and configure
            how cookies are handled.
          </p>

          <p className="mt-4 leading-7 text-gray-600">
            Please note that disabling essential cookies may prevent some
            RoleFit features, including authentication and account-related
            functionality, from working correctly.
          </p>
        </section>

        {/* Data security */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            8. Security
          </h2>

          <p className="leading-7 text-gray-600">
            We take reasonable technical and organizational measures to protect
            information associated with cookies and authentication sessions
            against unauthorized access, misuse, alteration, or disclosure.
          </p>
        </section>

        {/* Changes */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            9. Changes to This Cookie Policy
          </h2>

          <p className="leading-7 text-gray-600">
            We may update this Cookie Policy from time to time to reflect
            changes in our services, technologies, cookies, or legal
            requirements.
          </p>

          <p className="mt-4 leading-7 text-gray-600">
            When we make changes, we will update the "Last updated" date at the
            top of this page.
          </p>
        </section>

        {/* Contact */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            10. Contact Us
          </h2>

          <p className="leading-7 text-gray-600">
            If you have questions about this Cookie Policy or our use of
            cookies, you can contact us through the contact information
            provided on the RoleFit website.
          </p>
        </section>

        {/* Footer note */}
        <div className="border-t border-gray-200 pt-8">
          <p className="text-sm text-gray-500">
            By continuing to use RoleFit, you acknowledge that you have read
            this Cookie Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;