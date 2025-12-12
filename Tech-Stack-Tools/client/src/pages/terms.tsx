import { Layout } from "@/components/layout";
import { motion } from "framer-motion";

export default function Terms() {
  return (
    <Layout>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-serif text-4xl font-bold mb-4">Terms & Conditions</h1>
          <p className="text-muted-foreground mb-8">Last updated: December 1, 2024</p>

          <div className="prose prose-gray dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground">
                By accessing or using Salone Deaf Sign AI ("the Platform"), you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you may not access the Platform.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">2. Description of Service</h2>
              <p className="text-muted-foreground">
                Salone Deaf Sign AI is an online platform that provides sign language education through interactive lessons, AI-powered practice tools, quizzes, and community features. Our services are designed to make sign language learning accessible to everyone in Sierra Leone and beyond.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">3. User Accounts</h2>
              <p className="text-muted-foreground mb-4">
                To access certain features, you must create an account. You agree to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Provide accurate and complete registration information</li>
                <li>Maintain the security of your account credentials</li>
                <li>Notify us immediately of any unauthorized access</li>
                <li>Accept responsibility for all activities under your account</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">4. Acceptable Use</h2>
              <p className="text-muted-foreground mb-4">You agree not to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Use the Platform for any unlawful purpose</li>
                <li>Share harmful, offensive, or inappropriate content</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with or disrupt the Platform's functionality</li>
                <li>Copy, distribute, or modify our content without permission</li>
                <li>Impersonate other users or misrepresent your identity</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">5. Intellectual Property</h2>
              <p className="text-muted-foreground">
                All content on the Platform, including lessons, videos, graphics, and software, is owned by Salone Deaf Sign AI or our content partners. You may use this content for personal, non-commercial learning purposes only. Any other use requires our written permission.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">6. User Content</h2>
              <p className="text-muted-foreground">
                When you post content on our community forums or submit feedback, you grant us a non-exclusive, worldwide license to use, display, and distribute that content. You retain ownership of your content and are responsible for ensuring it does not violate any rights.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">7. Certificates</h2>
              <p className="text-muted-foreground">
                Certificates are awarded upon successful completion of courses and assessments. Certificates are issued for educational purposes and represent completion of our curriculum. They are not professional licenses or accreditation from any regulatory body.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">8. AI Features</h2>
              <p className="text-muted-foreground">
                Our AI sign recognition feature is provided as a learning aid. While we strive for accuracy, the AI may not always correctly identify signs. Results should be used as guidance for improvement, not as definitive assessments of signing ability.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">9. Disclaimer of Warranties</h2>
              <p className="text-muted-foreground">
                The Platform is provided "as is" without warranties of any kind. We do not guarantee that the Platform will be error-free, uninterrupted, or meet your specific requirements. We are not responsible for any learning outcomes or communication difficulties.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">10. Limitation of Liability</h2>
              <p className="text-muted-foreground">
                To the maximum extent permitted by law, Salone Deaf Sign AI shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the Platform.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">11. Termination</h2>
              <p className="text-muted-foreground">
                We may suspend or terminate your account at any time for violation of these terms. You may delete your account at any time through your profile settings. Upon termination, your right to use the Platform ceases immediately.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">12. Changes to Terms</h2>
              <p className="text-muted-foreground">
                We reserve the right to modify these terms at any time. We will notify users of significant changes via email or prominent notice on the Platform. Continued use after changes constitutes acceptance of the new terms.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">13. Governing Law</h2>
              <p className="text-muted-foreground">
                These terms shall be governed by the laws of Sierra Leone. Any disputes shall be resolved in the courts of Sierra Leone.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">14. Contact</h2>
              <p className="text-muted-foreground">
                For questions about these Terms & Conditions, please contact us at legal@salonedeafsign.ai or through our Contact page.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
