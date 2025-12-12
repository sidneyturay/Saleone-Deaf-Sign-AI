import { Layout } from "@/components/layout";
import { motion } from "framer-motion";

export default function PrivacyPolicy() {
  return (
    <Layout>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-serif text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground mb-8">Last updated: December 1, 2024</p>

          <div className="prose prose-gray dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">Introduction</h2>
              <p className="text-muted-foreground">
                Salone Deaf Sign AI ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our sign language learning platform.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">Information We Collect</h2>
              <h3 className="font-semibold text-lg mb-2">Personal Information</h3>
              <p className="text-muted-foreground mb-4">
                When you register for an account, we may collect:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Name and email address</li>
                <li>Username and password</li>
                <li>Profile information you choose to provide</li>
                <li>Learning preferences and accessibility settings</li>
              </ul>

              <h3 className="font-semibold text-lg mb-2 mt-6">Usage Data</h3>
              <p className="text-muted-foreground mb-4">
                We automatically collect certain information when you use our platform:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Lesson progress and completion data</li>
                <li>Quiz scores and practice session records</li>
                <li>Device information and browser type</li>
                <li>Usage patterns and feature interactions</li>
              </ul>

              <h3 className="font-semibold text-lg mb-2 mt-6">Camera Data</h3>
              <p className="text-muted-foreground">
                When you use our AI sign recognition feature, your camera feed is processed locally in your browser. We do not store, transmit, or retain any video recordings. Only aggregated practice session data (such as scores and timestamps) is saved to track your progress.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">How We Use Your Information</h2>
              <p className="text-muted-foreground mb-4">We use the information we collect to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Provide and maintain our learning platform</li>
                <li>Track your learning progress and issue certificates</li>
                <li>Personalize your learning experience</li>
                <li>Send important updates and notifications</li>
                <li>Improve our platform and develop new features</li>
                <li>Respond to your inquiries and support requests</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">Data Security</h2>
              <p className="text-muted-foreground">
                We implement appropriate technical and organizational security measures to protect your personal information. These include encryption, secure data storage, and access controls. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">Data Sharing</h2>
              <p className="text-muted-foreground mb-4">
                We do not sell your personal information. We may share your data with:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Service providers who help us operate our platform</li>
                <li>Legal authorities when required by law</li>
                <li>Other users (only information you choose to make public, such as forum posts)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">Your Rights</h2>
              <p className="text-muted-foreground mb-4">You have the right to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Access your personal data</li>
                <li>Correct inaccurate information</li>
                <li>Delete your account and data</li>
                <li>Export your learning data</li>
                <li>Opt out of marketing communications</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">Children's Privacy</h2>
              <p className="text-muted-foreground">
                Our platform is designed for users of all ages. For users under 13, we require parental consent and collect only the minimum information necessary for the learning experience.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">Changes to This Policy</h2>
              <p className="text-muted-foreground">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4">Contact Us</h2>
              <p className="text-muted-foreground">
                If you have questions about this Privacy Policy, please contact us at privacy@salonedeafsign.ai or through our Contact page.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
