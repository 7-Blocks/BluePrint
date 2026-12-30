import type { Metadata } from "next";
import {
  LegalDocumentLayout,
  type LegalSection,
} from "@/components/legal/legal-document-layout";

export const metadata: Metadata = {
  title: "Terms & Conditions | BluePrint",
  description:
    "Read the rules, responsibilities, and conditions governing your access to and use of BluePrint.",
};

const sections: LegalSection[] = [
  {
    id: "definitions",
    number: "01",
    title: "Definitions",
    content: (
      <>
        <ul>
          <li>
            <strong>Blueprint:</strong> The visual project scoping and planning
            web application maintained under the 7-Blocks/BluePrint project.
          </li>
          <li>
            <strong>Platform:</strong> The Blueprint website, workspace editor,
            APIs, and real-time collaboration services.
          </li>
          <li>
            <strong>User:</strong> Any individual who accesses, browses, or uses
            the Platform.
          </li>
          <li>
            <strong>Account:</strong> A registered user profile authenticated
            through Google OAuth / Supabase Auth.
          </li>
          <li>
            <strong>Project:</strong> Any workspace, canvas, node graph,
            revision history, or plan created within Blueprint.
          </li>
          <li>
            <strong>User Content:</strong> Project descriptions, requirements,
            comments, and other materials submitted by a User.
          </li>
          <li>
            <strong>Services:</strong> All features, tools, AI-assisted scoping
            outputs, and collaboration capabilities offered through the Platform.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "acceptance-of-terms",
    number: "02",
    title: "Acceptance of Terms",
    content: (
      <>
        <p>
          By accessing or using Blueprint, you agree to be bound by these Terms
          &amp; Conditions. Your use of the Platform is also governed by our{" "}
          <a href="/privacy-policy">Privacy Policy</a>, which explains how we
          collect and handle your information. If you do not agree to these
          terms, please do not use the Platform.
        </p>
      </>
    ),
  },
  {
    id: "account-registration",
    number: "03",
    title: "Account Registration and Responsibilities",
    content: (
      <>
        <ul>
          <li>
            You agree to provide accurate account information when signing in
            via supported authentication providers.
          </li>
          <li>
            You are responsible for maintaining the security of your connected
            Google account and any activity carried out under your Account.
          </li>
          <li>
            You must not share credentials, impersonate others, or misuse access
            to collaborative Projects.
          </li>
          <li>
            If you suspect unauthorized access to your Account, please notify
            the Blueprint maintainers promptly.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "acceptable-use",
    number: "04",
    title: "Acceptable Use",
    content: (
      <>
        <p>You agree not to use Blueprint to:</p>
        <ul>
          <li>Engage in any unlawful, harmful, or fraudulent activity.</li>
          <li>
            Attempt to disrupt, overload, reverse-engineer, or compromise the
            Platform or its collaboration infrastructure.
          </li>
          <li>
            Gain unauthorized access to other Users&apos; Accounts, Projects, or
            data.
          </li>
          <li>
            Submit malicious payloads, spam, or abusive content through forms,
            comments, or invitations.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "user-content",
    number: "05",
    title: "User Content and Project Data",
    content: (
      <>
        <p>
          You retain ownership of the User Content you submit to Blueprint. You
          are responsible for ensuring that you have the necessary rights and
          permissions to submit any project descriptions, notes, or materials.
        </p>
        <p>
          By submitting User Content, you grant Blueprint a limited,
          non-exclusive permission to store, process, display, and transmit that
          content solely as needed to operate the Services, collaborate with
          invited Project members, and generate requested outputs. When you
          delete a Project or request Account deletion, associated records are
          removed in accordance with our Privacy Policy.
        </p>
      </>
    ),
  },
  {
    id: "ai-disclaimer",
    number: "06",
    title: "AI-Generated Content Disclaimer",
    content: (
      <>
        <p>
          Blueprint uses AI-assisted features to generate suggested
          requirements, architecture nodes, and project plans. AI-generated
          output may contain inaccuracies, omissions, or outdated assumptions.
        </p>
        <p>
          You should review and validate all generated plans before relying on
          them for technical, commercial, or operational decisions. Blueprint
          does not guarantee that AI-generated content is always complete,
          error-free, or suitable for a specific purpose.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    number: "07",
    title: "Intellectual Property Rights",
    content: (
      <>
        <p>
          Blueprint&apos;s branding, visual design, interface components, and
          original platform materials remain the property of Blueprint and its
          contributors, subject to the repository&apos;s applicable open-source
          license.
        </p>
        <p>
          Nothing in these terms transfers ownership of your User Content to
          Blueprint, nor grants you unauthorized rights to redistribute
          Blueprint&apos;s branding or trademarks.
        </p>
      </>
    ),
  },
  {
    id: "third-party-services",
    number: "08",
    title: "Third-Party Services and Integrations",
    content: (
      <>
        <p>
          Blueprint relies on external services such as authentication
          providers, cloud hosting, managed databases, email delivery, and AI
          model APIs. These third-party services operate under their own terms
          and privacy policies, and Blueprint is not responsible for outages or
          policy changes introduced by external providers.
        </p>
      </>
    ),
  },
  {
    id: "service-availability",
    number: "09",
    title: "Service Availability and Modifications",
    content: (
      <>
        <p>
          We may update, improve, suspend, or discontinue features of Blueprint
          at any time. While we aim to keep the Platform reliable, we do not
          promise uninterrupted or error-free availability, and scheduled or
          unscheduled maintenance may occur.
        </p>
      </>
    ),
  },
  {
    id: "termination",
    number: "10",
    title: "Account Suspension and Termination",
    content: (
      <>
        <p>
          We reserve the right to restrict or suspend access to an Account if we
          reasonably believe these Terms have been violated or if continued
          access poses a security risk. You may stop using Blueprint at any time
          and request removal of your Account and associated data.
        </p>
      </>
    ),
  },
  {
    id: "limitation-of-liability",
    number: "11",
    title: "Limitation of Liability",
    content: (
      <>
        <p>
          To the fullest extent permitted by applicable law, Blueprint and its
          maintainers shall not be liable for indirect, incidental, special, or
          consequential damages arising from your use of the Platform, including
          reliance on AI-generated outputs, data loss, or temporary service
          interruptions.
        </p>
      </>
    ),
  },
  {
    id: "governing-law",
    number: "12",
    title: "Governing Law and Dispute Resolution",
    content: (
      <>
        <p>
          The governing law, venue, and dispute-resolution terms applicable to
          your use of Blueprint will be determined by the project operator
          following formal legal review. No external jurisdiction or arbitration
          provisions from third-party reference documents apply here.
        </p>
      </>
    ),
  },
  {
    id: "changes-and-contact",
    number: "13",
    title: "Changes to Terms and Contact",
    content: (
      <>
        <p>
          We may revise these Terms &amp; Conditions from time to time. Updated
          versions will be posted on this page with a revised &ldquo;Last
          Updated&rdquo; date. Continued use of Blueprint after changes are
          posted constitutes acceptance of the revised terms.
        </p>
        <p>
          Questions about these terms may be submitted via the official
          repository at{" "}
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

export default function TermsAndConditionsPage() {
  return (
    <LegalDocumentLayout
      title="Terms & Conditions"
      subtitle="Please read these terms carefully before accessing or using Blueprint."
      lastUpdated="December 23, 2026"
      intro="These Terms & Conditions govern your access to and use of Blueprint, including its workspace editor, collaboration tools, and AI-assisted project planning features."
      sections={sections}
      otherPage={{
        description: "Also review",
        label: "Privacy Policy",
        href: "/privacy-policy",
      }}
    />
  );
}
