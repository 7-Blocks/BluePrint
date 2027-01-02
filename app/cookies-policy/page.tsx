import type { Metadata } from "next";
import Link from "next/link";
import { LandingFooter } from "@/components/landing/footer";
import { LandingNav } from "@/components/landing/nav";
import {
  LegalDocumentLayout,
  type LegalSection,
} from "@/components/legal/legal-document-layout";

export const metadata: Metadata = {
  title: "Cookies Policy | BluePrint",
  description:
    "Learn how BluePrint uses cookies and similar technologies for authentication, preferences, security, and core site functionality.",
};

const sections: LegalSection[] = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction",
    content: (
      <>
        <p>
          This Cookies Policy explains how BluePrint uses cookies and similar
          technologies (such as browser local storage and IndexedDB) when you
          visit or use our website and workspace.
        </p>
        <p>
          Cookies are small text files that a website stores on your device to
          remember information about your visit. Similar technologies, such as
          local storage and IndexedDB, can also store preferences and local
          project data in your browser. BluePrint uses these technologies only
          where needed to operate the platform, keep you signed in, remember
          basic preferences, and support local/offline workspace functionality.
        </p>
      </>
    ),
  },
  {
    id: "types-of-cookies",
    number: "02",
    title: "Types of Cookies We Use",
    content: (
      <>
        <p>
          BluePrint currently uses a limited set of technologies that fall into
          these categories:
        </p>
        <ul>
          <li>
            <strong>Essential cookies:</strong> Required for core platform
            functionality, including secure sign-in, authentication sessions,
            and access to saved workspaces.
          </li>
          <li>
            <strong>Functional storage:</strong> Used to remember preferences
            and local app data in your browser, such as theme/appearance
            settings, workspace/editor/notification preferences, local
            sign-in/profile state, locally stored project records, and
            IndexedDB-cached project/collaboration content, so the interface and
            your work persist on that device.
          </li>
          <li>
            <strong>Performance/analytics:</strong> BluePrint uses Vercel
            Analytics to understand aggregated site usage and improve the
            product. Vercel Analytics is configured as a privacy-friendly
            measurement tool and does not use cookies for visitor
            identification. BluePrint does not use advertising cookies.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use-cookies",
    number: "03",
    title: "How We Use Cookies",
    content: (
      <>
        <p>BluePrint uses cookies and similar technologies to:</p>
        <ul>
          <li>
            <strong>Authenticate users:</strong> Confirm your identity when you
            sign in with Google through Supabase Auth.
          </li>
          <li>
            <strong>Maintain sessions:</strong> Keep you signed in while you
            navigate between pages and return to the workspace.
          </li>
          <li>
            <strong>Remember preferences and local data:</strong> Store basic
            interface preferences and local workspace data, such as theme,
            workspace/notification/editor settings, local sign-in/profile
            information, locally stored project records, and IndexedDB-cached
            project/collaboration content on your device.
          </li>
          <li>
            <strong>Support security:</strong> Help protect accounts, prevent
            unauthorized access, and maintain the integrity of authenticated
            requests.
          </li>
          <li>
            <strong>Operate core functionality:</strong> Ensure the website,
            project workspace, and collaboration features work reliably.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "third-party-cookies",
    number: "04",
    title: "Third-Party Cookies and Services",
    content: (
      <>
        <p>
          Some cookies or similar technologies may be set by third-party
          services that BluePrint relies on to provide core functionality:
        </p>
        <ul>
          <li>
            <strong>Supabase Auth:</strong> Used for authentication and session
            management. Supabase may store session-related cookies or tokens in
            your browser as part of the sign-in flow.
          </li>
          <li>
            <strong>Google OAuth:</strong> When you choose to sign in with
            Google, Google may process data on its own domains under its own
            policies during the authentication process.
          </li>
          <li>
            <strong>Vercel Analytics:</strong> Used for privacy-friendly,
            aggregated usage measurement. It does not use cookies for visitor
            identification.
          </li>
        </ul>
        <p>
          BluePrint does not use third-party advertising cookies. For details on
          how we handle personal data, see our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "cookie-management",
    number: "05",
    title: "Cookie Management",
    content: (
      <>
        <p>
          You can view, control, disable, or delete cookies through your browser
          settings. Most browsers also let you clear local storage, IndexedDB,
          and other site data.
        </p>
        <ul>
          <li>
            <strong>Browser controls:</strong> Use your browser&apos;s privacy or
            site settings to block or remove cookies and site data for BluePrint.
          </li>
          <li>
            <strong>Device/browser differences:</strong> The exact steps depend
            on the browser and device you use (for example, Chrome, Firefox,
            Safari, or Edge).
          </li>
          <li>
            <strong>Effect of disabling:</strong> If you disable essential
            authentication cookies or clear session/site data, you may be signed
            out and may lose locally stored projects, settings, profile data, or
            locally cached project content (including changes that have not yet
            synced) in addition to access to saved collaborative workspaces.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "cookie-consent",
    number: "06",
    title: "Cookie Consent",
    content: (
      <>
        <p>
          BluePrint currently uses essential cookies and similar technologies
          needed to provide the service, along with privacy-friendly usage
          measurement that does not rely on advertising cookies.
        </p>
        <p>
          Because BluePrint does not currently use non-essential advertising
          cookies or a separate cookie-consent management system, there is no
          cookie banner for opting into optional advertising categories. You can
          manage cookies and site data at any time through your browser
          settings. If BluePrint introduces non-essential cookies in the future,
          this policy will be updated and any required consent choices will be
          provided.
        </p>
      </>
    ),
  },
  {
    id: "data-retention",
    number: "07",
    title: "Data Retention",
    content: (
      <>
        <p>
          Cookies and similar technologies may remain on your device for
          different periods depending on their purpose:
        </p>
        <ul>
          <li>
            <strong>Session cookies:</strong> Temporary cookies that help manage
            your current visit or sign-in session. They are typically removed
            when you close your browser or when the session ends.
          </li>
          <li>
            <strong>Persistent cookies/storage:</strong> Data that remains until
            it expires or you delete it. For example, authentication sessions
            may persist for a configured period so you can stay signed in, and
            browser storage (including local storage and IndexedDB) may retain
            preferences/settings, locally stored project records, and cached
            project/collaboration content until you clear site data.
          </li>
        </ul>
        <p>
          Retention periods can vary based on browser settings, the service
          configuration, and whether you manually clear cookies or site data.
        </p>
      </>
    ),
  },
  {
    id: "updates-to-this-policy",
    number: "08",
    title: "Updates to This Policy",
    content: (
      <>
        <p>
          We may update this Cookies Policy from time to time to reflect changes
          in BluePrint, the technologies we use, or applicable requirements.
          When we make changes, we will update the &ldquo;Last Updated&rdquo;
          date at the top of this page.
        </p>
        <p>
          We encourage you to review this page periodically to stay informed
          about how BluePrint uses cookies and similar technologies.
        </p>
      </>
    ),
  },
  {
    id: "contact-information",
    number: "09",
    title: "Contact Information",
    content: (
      <>
        <p>
          If you have questions about this Cookies Policy or BluePrint&apos;s
          use of cookies, please contact the BluePrint maintainers through the
          official repository at{" "}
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

export default function CookiesPolicyPage() {
  return (
    <>
      <LandingNav />
      <div className="pt-14">
        <LegalDocumentLayout
          title="Cookies Policy"
          subtitle="Learn how BluePrint uses cookies and similar technologies to keep the platform secure, functional, and reliable."
          lastUpdated="January 1, 2027"
          lastUpdatedIso="2027-01-01"
          intro="This Cookies Policy describes the types of cookies and similar technologies BluePrint uses, why we use them, and the choices you have for managing them."
          sections={sections}
          otherPage={{
            description: "Also review",
            label: "Privacy Policy",
            href: "/privacy-policy",
          }}
        />
      </div>
      <LandingFooter />
    </>
  );
}
