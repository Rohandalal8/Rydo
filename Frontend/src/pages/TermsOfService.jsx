
import React from 'react';
import { Link } from 'react-router-dom';

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link to="/" className="inline-flex items-center text-black hover:text-gray-600">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Rydo
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 ">
        <div className="bg-white rounded-lg shadow-sm px-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Terms of Service</h1>
          <p className="text-gray-600 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Agreement to Terms</h2>
              <p className="text-gray-700 mb-4">
                By accessing or using Rydo's services, you agree to be bound by these Terms of Service 
                and all applicable laws and regulations. If you do not agree with any of these terms, 
                you are prohibited from using our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Description of Service</h2>
              <p className="text-gray-700 mb-4">
                Rydo provides a technology platform that connects riders with independent drivers 
                for transportation services. We do not provide transportation services directly; 
                rather, we facilitate connections between users.
              </p>
              
              <h3 className="text-xl font-medium text-gray-900 mb-3">Service Availability</h3>
              <p className="text-gray-700 mb-4">
                Our services may not be available in all geographic areas. Service availability, 
                features, and pricing may vary by location.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. User Accounts and Eligibility</h2>
              
              <h3 className="text-xl font-medium text-gray-900 mb-3">Account Creation</h3>
              <p className="text-gray-700 mb-4">
                To use our services, you must create an account and provide accurate, complete information. 
                You are responsible for maintaining the confidentiality of your account credentials.
              </p>

              <h3 className="text-xl font-medium text-gray-900 mb-3">Eligibility Requirements</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>You must be at least 18 years old</li>
                <li>You must have the legal capacity to enter into contracts</li>
                <li>You must not be prohibited from using our services under applicable law</li>
                <li>For drivers: must have a valid driver's license and meet additional requirements</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. User Responsibilities and Conduct</h2>
              
              <h3 className="text-xl font-medium text-gray-900 mb-3">Prohibited Activities</h3>
              <p className="text-gray-700 mb-4">You agree not to:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>Use our services for illegal activities</li>
                <li>Harass, threaten, or discriminate against other users</li>
                <li>Provide false or misleading information</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Use our services while under the influence of drugs or alcohol</li>
                <li>Transport prohibited items or substances</li>
              </ul>

              <h3 className="text-xl font-medium text-gray-900 mb-3">Safety Requirements</h3>
              <p className="text-gray-700 mb-4">
                All users must follow safety guidelines, including wearing seatbelts, 
                following traffic laws, and reporting safety concerns immediately.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Payment and Pricing</h2>
              
              <h3 className="text-xl font-medium text-gray-900 mb-3">Fare Calculation</h3>
              <p className="text-gray-700 mb-4">
                Fares are calculated based on time, distance, and local market factors. 
                Dynamic pricing may apply during periods of high demand.
              </p>

              <h3 className="text-xl font-medium text-gray-900 mb-3">Payment Methods</h3>
              <p className="text-gray-700 mb-4">
                We accept various payment methods including credit cards, debit cards, and digital wallets. 
                You authorize us to charge your selected payment method for all applicable fees.
              </p>

              <h3 className="text-xl font-medium text-gray-900 mb-3">Cancellation and Refunds</h3>
              <p className="text-gray-700 mb-4">
                Cancellation fees may apply. Refunds are handled on a case-by-case basis 
                according to our refund policy.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Driver Terms</h2>
              
              <h3 className="text-xl font-medium text-gray-900 mb-3">Independent Contractor Status</h3>
              <p className="text-gray-700 mb-4">
                Drivers are independent contractors, not employees of Rydo. You maintain full control 
                over when, where, and how you provide services.
              </p>

              <h3 className="text-xl font-medium text-gray-900 mb-3">Vehicle Requirements</h3>
              <p className="text-gray-700 mb-4">
                Drivers must maintain vehicles that meet our safety and quality standards, 
                including valid registration, insurance, and regular inspections.
              </p>

              <h3 className="text-xl font-medium text-gray-900 mb-3">Background Checks</h3>
              <p className="text-gray-700 mb-4">
                All drivers must pass background checks and ongoing monitoring to ensure rider safety.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Intellectual Property</h2>
              <p className="text-gray-700 mb-4">
                The Rydo platform, including our app, website, logos, and content, is protected by 
                intellectual property laws. You may not copy, modify, or distribute our content 
                without permission.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Privacy and Data</h2>
              <p className="text-gray-700 mb-4">
                Your privacy is important to us. Please review our Privacy Policy to understand 
                how we collect, use, and protect your information.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Disclaimers and Limitation of Liability</h2>
              
              <h3 className="text-xl font-medium text-gray-900 mb-3">Service Disclaimers</h3>
              <p className="text-gray-700 mb-4">
                Our services are provided "as is" without warranties. We do not guarantee service 
                availability, response times, or that rides will be available when requested.
              </p>

              <h3 className="text-xl font-medium text-gray-900 mb-3">Limitation of Liability</h3>
              <p className="text-gray-700 mb-4">
                To the maximum extent permitted by law, Rydo shall not be liable for any indirect, 
                incidental, special, or consequential damages arising from your use of our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Indemnification</h2>
              <p className="text-gray-700 mb-4">
                You agree to indemnify and hold Rydo harmless from any claims, damages, or expenses 
                arising from your use of our services or violation of these terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Dispute Resolution</h2>
              
              <h3 className="text-xl font-medium text-gray-900 mb-3">Arbitration</h3>
              <p className="text-gray-700 mb-4">
                Any disputes arising from these terms or your use of our services will be resolved 
                through binding arbitration rather than in court.
              </p>

              <h3 className="text-xl font-medium text-gray-900 mb-3">Governing Law</h3>
              <p className="text-gray-700 mb-4">
                These terms are governed by the laws of [Your Jurisdiction], without regard to 
                conflict of law principles.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. Termination</h2>
              <p className="text-gray-700 mb-4">
                We may terminate or suspend your account at any time for violation of these terms 
                or for any other reason. You may also terminate your account at any time.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">13. Changes to Terms</h2>
              <p className="text-gray-700 mb-4">
                We may update these Terms of Service from time to time. Continued use of our services 
                after changes constitutes acceptance of the new terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">14. Contact Information</h2>
              <p className="text-gray-700 mb-4">
                For questions about these Terms of Service, please contact us:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700">
                  <strong>Email:</strong> legal@rydo.com<br />
                  <strong>Address:</strong> Rydo Inc., 123 Transportation Ave, Tech City, TC 12345<br />
                  <strong>Phone:</strong> +1 (555) 123-4567
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">15. Severability</h2>
              <p className="text-gray-700 mb-4">
                If any provision of these terms is found to be unenforceable, the remaining 
                provisions will continue in full force and effect.
              </p>
            </section>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <p className="text-center text-gray-600">
            © 2025 Rydo Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default TermsOfService;