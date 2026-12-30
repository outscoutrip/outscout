import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { APP } from "@travel-board/shared";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `Learn how ${APP.name} collects, uses, and protects your information.`,
};

const sections = [
  { id: "information", label: "Information we collect" },
  { id: "use", label: "How we use information" },
  { id: "visibility", label: "Your content and visibility" },
  { id: "sharing", label: "When information is shared" },
  { id: "cookies", label: "Cookies and device storage" },
  { id: "retention", label: "Retention and deletion" },
  { id: "choices", label: "Your choices" },
  { id: "security", label: "Security and children" },
  { id: "changes", label: "Changes and contact" },
] as const;

function PolicySection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 border-b border-border py-8 last:border-b-0"
    >
      <h2
        id={`${id}-title`}
        className="text-xl font-semibold tracking-tight sm:text-2xl"
      >
        {title}
      </h2>
      <div className="mt-3 space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <main className="flex-1">
      <div className="border-b border-border bg-gradient-to-b from-secondary/70 to-background">
        <header className="mx-auto max-w-6xl px-5 pb-10 pt-12 sm:px-8 sm:pb-14 sm:pt-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Your plans, your privacy
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Privacy policy
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            This policy explains what information {APP.name} uses to help you
            discover places, make plans, and bring people together.
          </p>
          <p className="mt-5 text-sm text-muted-foreground">
            Effective date: <time dateTime="2026-12-29">December 29, 2026</time>
          </p>
        </header>
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
        <aside
          className="lg:sticky lg:top-24 lg:self-start"
          aria-label="Policy contents"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
            On this page
          </p>
          <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="shrink-0 rounded-full border border-border px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:bg-secondary hover:text-foreground lg:rounded-lg lg:border-transparent lg:px-3"
              >
                {section.label}
              </a>
            ))}
          </nav>
        </aside>

        <article className="min-w-0">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6">
            <h2 className="text-base font-semibold">The short version</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              We use account and planning information to run Outscout. You
              choose what to share through profile and board visibility. We
              don’t sell personal information. You can change your settings or
              request account deletion from the app.
            </p>
          </div>

          <PolicySection id="information" title="Information we collect">
            <p>
              <strong className="font-semibold text-foreground">
                Account and profile information.
              </strong>{" "}
              When you register or sign in, we receive your name and email
              address. Google sign-in may also provide a profile photo. You can
              add a biography, avatar, cover image, home base, profile privacy
              setting, and onboarding choices.
            </p>
            <p>
              <strong className="font-semibold text-foreground">
                Plans and content.
              </strong>{" "}
              We store the content you create or save, including boards,
              destinations, place references, schedules, itinerary details,
              notes, checklists, budgets and expenses, polls and votes,
              messages, comments, reactions, saved places, saved boards, and
              uploaded images. We also store your follows, invitations, and
              notification preferences to provide collaboration and social
              features.
            </p>
            <p>
              <strong className="font-semibold text-foreground">
                Location and place searches.
              </strong>{" "}
              If you allow location access, the app can use your device’s
              coordinates to find nearby places or show your position on a map.
              You can deny permission and search by a place or city instead.
              Search text and the location or region you choose may be sent to
              the place service used to answer that request. Destinations and
              place details you add to a board are stored with that board.
            </p>
            <p>
              <strong className="font-semibold text-foreground">
                Technical information.
              </strong>{" "}
              Our servers receive standard request and device information
              needed to operate and protect the service, such as IP address,
              browser or app platform, device label when provided, and
              diagnostic details about failed requests. Mobile product events
              are currently recorded only in development logs; Outscout does
              not currently send them to a third-party analytics service.
            </p>
          </PolicySection>

          <PolicySection id="use" title="How we use information">
            <p>We use information to:</p>
            <ul className="list-disc space-y-2 pl-5 marker:text-primary">
              <li>create and secure accounts, sign you in, and recover access;</li>
              <li>
                store and display boards, places, messages, and other content
                according to the access settings you choose;
              </li>
              <li>
                help collaborators coordinate plans and send the notifications
                you enable;
              </li>
              <li>
                personalize discovery and place suggestions using your selected
                interests and plan details;
              </li>
              <li>deliver support, service messages, and account security notices; and</li>
              <li>prevent abuse, investigate reports, troubleshoot failures, and maintain the service.</li>
            </ul>
          </PolicySection>

          <PolicySection id="visibility" title="Your content and visibility">
            <p>
              Your profile and each board have visibility controls. A public
              profile or board can be viewed by people who visit or discover
              it. A private profile or board is limited to the people allowed
              by its settings and membership. A board’s collaborators can see
              the planning content available to their role. Messages in a
              conversation are visible to its members; messages associated
              with a public board may be visible to people who can access that
              board conversation.
            </p>
            <p>
              Before adding sensitive details, check the profile and board
              visibility settings. People who can view shared content may
              copy, screenshot, or share it outside Outscout, and changing a
              setting cannot remove copies they already made.
            </p>
          </PolicySection>

          <PolicySection id="sharing" title="When information is shared">
            <p>
              We share information when needed to provide a feature, when you
              direct us to share it, or when required to protect users and
              comply with the law. This includes sharing content with board
              members and people who can view public profiles or boards.
            </p>
            <p>
              We use service providers for hosting, databases, email delivery,
              image storage, sign-in, push notifications, maps, and place
              information. Depending on the feature, these can include Google
              Sign-In and Places, Resend for transactional email,
              Wikimedia/Wikipedia for place-image lookup, Cloudinary when image
              storage is configured, and Expo or Firebase Cloud Messaging for
              push delivery. Providers receive information needed for the
              feature and handle it under their own terms and privacy practices.
              When you follow an external map or website link, that service’s
              privacy policy applies to your activity there.
            </p>
            <p>
              We may also disclose information if we reasonably believe it is
              necessary to comply with a legal process, protect someone’s
              safety, investigate misuse, or protect Outscout and its users.
            </p>
          </PolicySection>

          <PolicySection id="cookies" title="Cookies and device storage">
            <p>
              The web app uses essential cookies to keep your sign-in session
              working and a small session marker so protected pages can route
              correctly. Authentication tokens are stored in HTTP-only cookies
              and are not readable by page scripts. The app may use browser or
              device storage for temporary sign-in flow data and interface
              preferences, such as a board canvas view. These are used to
              provide the app, not for third-party advertising.
            </p>
          </PolicySection>

          <PolicySection id="retention" title="Retention and deletion">
            <p>
              We keep account and planning information while it is needed to
              provide Outscout. You can delete your account from Settings. The
              deletion action removes the account and associated records from
              the active service, including boards you own. Limited copies may
              remain temporarily in backups or with a service provider, or be
              retained where necessary for security, dispute resolution, or a
              legal obligation.
            </p>
            <p>
              Some information you shared with other people may have been
              copied or saved outside your account. Deleting your account
              cannot delete those independent copies. Contact us if you need
              help with a data request.
            </p>
          </PolicySection>

          <PolicySection id="choices" title="Your choices">
            <ul className="list-disc space-y-2 pl-5 marker:text-primary">
              <li>
                Edit your profile, profile visibility, and notification
                preferences in Settings.
              </li>
              <li>
                Choose a visibility setting for each board and manage who can
                collaborate on it.
              </li>
              <li>
                Turn off location permission in your browser or device
                settings, or search manually.
              </li>
              <li>
                Review and revoke signed-in sessions from account security
                settings.
              </li>
              <li>
                Delete your account from Settings or email us to ask about
                access, correction, or deletion of your information.
              </li>
            </ul>
            <p>
              Depending on where you live, local privacy laws may give you
              additional rights. We’ll review requests under the rules that
              apply to you.
            </p>
          </PolicySection>

          <PolicySection id="security" title="Security and children">
            <p>
              We use safeguards designed to protect information, including
              encrypted connections and access controls. No online service can
              guarantee perfect security, so keep your sign-in details private
              and tell us if you believe your account has been compromised.
            </p>
            <p>
              Outscout is not designed for children under 13, and we do not
              knowingly collect personal information from children under 13.
              If you believe a child has provided information, contact us so
              we can review and remove it where appropriate.
            </p>
          </PolicySection>

          <PolicySection id="changes" title="Changes and contact">
            <p>
              We may update this policy as Outscout changes. We’ll update the
              effective date above and provide additional notice when a change
              materially affects how information is handled.
            </p>
            <p>
              Questions or privacy requests? Email{" "}
              <a
                className="font-semibold text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary"
                href={`mailto:${APP.supportEmail}`}
              >
                {APP.supportEmail}
              </a>
              . You can also read our{" "}
              <Link
                className="font-semibold text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary"
                href="/terms"
              >
                Terms of service
              </Link>
              .
            </p>
          </PolicySection>
        </article>
      </div>
    </main>
  );
}
