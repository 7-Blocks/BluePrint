import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalDocumentLayout,
  type LegalSection,
} from "@/components/legal/legal-document-layout";

export const metadata: Metadata = {
  title: "Privacy Policy | BluePrint",
  description:
    "Learn how BluePrint collects, processes, stores, and protects your account information, project descriptions, and generated content.",
};

const sections: LegalSection[] = [
  {
    id: "information-we-collect",
    number: "01",
    title: "Information We Collect",
    content: (
      <>
        <p>
          When you use BluePrint, we collect information required to operate the
          platform, authenticate your account, and generate structured project
          plans.
        </p>
        <ul>
          <li>
            <strong>Account and profile information:</strong> Your name, email
            address, and profile avatar URL provided during registration or
            sign-in.
          </li>
          <li>
            <strong>Authentication data:</strong> Identifiers provided through
            Google OAuth and our authentication provider (such as your Supabase
            user ID).
          </li>
          <li>
            <strong>Project and user-submitted content:</strong> Project titles,
            descriptions, requirements, canvas nodes, edges, comments, and
            collaborator invitations you submit or manage within BluePrint.
          </li>
          <li>
            <strong>Generated content:</strong> Structured project plans,
            architecture nodes, and related outputs generated or stored through
            the platform.
          </li>
          <li>
            <strong>Basic technical and usage data:</strong> Essential session
            state, request logs, and diagnostic information needed to keep the
            service secure and reliable.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    number: "02",
    title: "How We Use Your Information",
    content: (
      <>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Provide, operate, and maintain BluePrint and its workspace features.</li>
          <li>Authenticate users, manage sessions, and synchronize account profiles.</li>
          <li>
            Process submitted project descriptions to generate structured
            requirements and visual project plans.
          </li>
          <li>Enable collaboration, invitations, revisions, and notifications.</li>
          <li>Improve platform functionality, reliability, and usability.</li>
          <li>
            Provide support, respond to inquiries, maintain security, and
            prevent misuse or unauthorized access.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "ai-processing",
    number: "03",
    title: "AI Processing and User Content",
    content: (
      <>
        <p>
          BluePrint uses automated and AI-assisted processing to turn vague
          project descriptions into structured requirements and visual diagrams.
        </p>
        <p>
          When you trigger AI-assisted scoping or generation, the relevant
          project description and prompt context may be sent to external AI
          service providers configured by the BluePrint deployment. External
          providers process that content strictly to generate the requested
          output and are subject to their respective data processing terms and
          retention configurations.
        </p>
        <p>
          Whether submitted content is retained temporarily or used for model
          training depends on the active provider API configuration and
          agreement used by the platform operator. You should avoid submitting
          sensitive personal data, passwords, or regulated confidential
          information inside project prompts.
        </p>
      </>
    ),
  },
  {
    id: "data-sharing",
    number: "04",
    title: "Data Sharing and Third-Party Services",
    content: (
      <>
        <p>
          We do not sell your personal information. We share data only with
          service providers necessary to run BluePrint, including:
        </p>
        <ul>
          <li>
            <strong>Authentication providers:</strong> Google OAuth and Supabase
            Auth for secure sign-in and session management.
          </li>
          <li>
            <strong>Database and hosting providers:</strong> Infrastructure
            providers that host the web application, real-time collaboration
            server, and PostgreSQL database.
          </li>
          <li>
            <strong>AI providers:</strong> External model APIs used to generate
            structured project scoping outputs.
          </li>
          <li>
            <strong>Email/notification services:</strong> Services used to
            deliver project invitations or account-related communications.
          </li>
        </ul>
        <p>
          We may also disclose information when required by law, to protect our
          rights and platform security, or in connection with a change in
          platform ownership.
        </p>
      </>
    ),
  },
  {
    id: "data-storage-security",
    number: "05",
    title: "Data Storage and Security",
    content: (
      <>
        <p>
          Account profiles, projects, nodes, edges, comments, and collaboration
          documents are stored in a managed PostgreSQL database accessed via
          Prisma. Authentication sessions are managed through Supabase Auth.
        </p>
        <p>
          We apply standard safeguards such as authenticated API routes,
          project-level membership checks, encrypted transport (HTTPS/TLS), and
          access restrictions to help protect against unauthorized access.
          However, no online service or storage system can guarantee complete
          security.
        </p>
      </>
    ),
  },
  {
    id: "cookies-tracking",
    number: "06",
    title: "Cookies and Tracking",
    content: (
      <>
        <p>
          BluePrint uses essential cookies and browser storage strictly as
          needed to maintain authenticated sessions, preserve user preferences
          (such as theme selection), and support core application functionality.
        </p>
        <p>
          You can control or delete cookies through your browser settings.
          Disabling essential authentication cookies may prevent you from
          signing in or accessing saved workspaces.
        </p>
        <p>
          For more details, see our{" "}
          <Link href="/cookies-policy">Cookies Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "user-rights",
    number: "07",
    title: "User Rights and Data Control",
    content: (
      <>
        <p>
          You may review and update your basic profile details and manage or
          delete projects directly within BluePrint where those controls are
          available.
        </p>
        <p>
          To request access to, correction of, or deletion of your account and
          associated project data, contact the BluePrint team through the
          project&apos;s official contact channel listed below. We will review
          and fulfill requests in accordance with applicable requirements.
        </p>
      </>
    ),
  },
  {
    id: "data-retention",
    number: "08",
    title: "Data Retention",
    content: (
      <>
        <p>
          We retain your account profile and project data for as long as your
          account remains active or as needed to provide the service. When a
          project is deleted, associated project records such as nodes, edges,
          comments, revisions, and memberships are removed via cascading
          database deletes.
        </p>
        <p>
          Residual backups or security logs may remain for a limited period
          before being rotated or purged according to infrastructure policies.
        </p>
      </>
    ),
  },
  {
    id: "international-transfers",
    number: "09",
    title: "International Data Transfers",
    content: (
      <>
        <p>
          Depending on where our hosting, database, authentication, and AI
          providers operate, your information may be processed on servers located
          outside your country of residence. We rely on reputable cloud
          infrastructure providers that maintain standard contractual and
          technical safeguards for cross-border processing.
        </p>
      </>
    ),
  },
  {
    id: "policy-updates-contact",
    number: "10",
    title: "Policy Updates and Contact",
    content: (
      <>
        <p>
          We may update this Privacy Policy from time to time as BluePrint
          evolves. Any updates will be published on this page with an updated
          &ldquo;Last Updated&rdquo; date.
        </p>
        <p>
          For privacy-related questions or data requests, please reach out to
          the BluePrint maintainers via the official repository at{" "}
          <a
            href="https://github.com/7-Blocks/BluePrint"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/7-Blocks/BluePrint
          </a>
          .
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      title="Privacy Policy"
      subtitle="Your privacy matters to us. Learn how Blueprint collects, uses, and protects your information."
      lastUpdated="December 23, 2026"
      intro="This Privacy Policy explains how BluePrint collects, processes, stores, and protects information when you access our visual project scoping platform."
      sections={sections}
      otherPage={{
        description: "Also review",
        label: "Terms & Conditions",
        href: "/terms-and-conditions",
      }}
    />
  );
}
