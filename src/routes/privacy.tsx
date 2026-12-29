import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — The Nesting Place" },
      {
        name: "description",
        content:
          "How The Nesting Place collects, uses and protects the information you share with us.",
      },
      { property: "og:title", content: "Privacy Policy — The Nesting Place" },
      { property: "og:description", content: "How we handle your information." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <article className="mx-auto mb-16 mt-10 max-w-3xl space-y-5 px-5 text-base text-muted-foreground sm:mt-14 sm:text-lg [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground sm:[&_h2]:text-2xl [&_a]:break-words">
        <p>
          The Nesting Place ("we", "us") respects your privacy and the privacy of your child. This
          policy explains what information we collect through this website and how we use it. It was
          last updated in December 2026.
        </p>
        <h2>Information you give us</h2>
        <p>
          When you use our contact form, we collect your name, email address, phone number and
          message. We use this only to reply to your enquiry and to discuss support for your child.
          Your message is stored securely and also sent to our team by email.
        </p>
        <h2>Visitor statistics</h2>
        <p>
          Our website hosting provider may record basic, anonymous visit statistics such as pages
          visited, the site that referred you, your country, browser, operating system and device
          type, time on page, page speed and errors. These statistics use no cookies, store nothing
          on your device, do not keep IP addresses and do not identify you. We use them only to
          understand how the website is used and to keep it working reliably. Detailed data is kept
          for 90 days and daily summaries for a year.
        </p>
        <h2>Fonts</h2>
        <p>
          We load fonts from Google Fonts, which means your browser connects to Google's servers
          when you view our site.
        </p>
        <h2>Sharing</h2>
        <p>
          We never sell your information. We share it only with services that help us run this
          website and send email, and only as needed to respond to you.
        </p>
        <h2>Your child's information</h2>
        <p>
          Any information about your child shared during assessments or sessions is kept
          confidential and is only shared with your consent.
        </p>
        <h2>Your choices</h2>
        <p>
          You can ask us to see, correct or delete the information you have shared by calling{" "}
          {SITE.phoneDisplay} or emailing {SITE.email}.
        </p>
        <h2>Contact</h2>
        <p>The Nesting Place, {SITE.address}.</p>
      </article>
    </>
  );
}
