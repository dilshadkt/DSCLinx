import Banner from "@/components/Banner";
import Link from "next/link";
import { ADDRESS, EMAIL, PHONE } from "@/components/landing/content";

export const metadata = {
  title: "Privacy Policy | DSCLINX",
  description:
    "How DSC Linx collects, uses and protects the personal information you share through this website.",
};

const LAST_UPDATED = "November 27, 2026";

const SECTIONS = [
  {
    heading: "Information we collect",
    paragraphs: ["We collect the information you enter in our forms:"],
    items: [
      "Contact form: your name, company name, email address, phone number, project type and message.",
      "Quote request form: your name, mobile number, project type, preferred start time and which form on the page you used.",
    ],
    after: [
      "If you contact us by phone, email or WhatsApp, we also receive the details you share with us that way.",
      "When you browse this website, our analytics and advertising tools may collect technical information such as your IP address, browser and device type, the pages you visit, the buttons you click and how you reached the website.",
    ],
  },
  {
    heading: "How we use your information",
    paragraphs: ["We use your information to:"],
    items: [
      "Respond to your enquiry and prepare quotes.",
      "Arrange consultations and site visits, and deliver the services you request.",
      "Measure how our website and advertising perform, and improve them.",
      "Protect our forms against spam and misuse.",
      "Meet our legal obligations.",
    ],
  },
  {
    heading: "Cookies and similar technologies",
    paragraphs: [
      "This website uses Google Tag Manager and the Google Ads tag. These tools may set cookies or use similar technologies to record visits, button clicks and form submissions, so we can tell which of our ads lead to enquiries.",
      "You can block or delete cookies in your browser settings, and you can manage the ads Google shows you in Google's ad settings. Some parts of the website may not work as expected if cookies are blocked.",
    ],
  },
  {
    heading: "Service providers and third parties",
    paragraphs: [
      "We rely on other companies to run parts of this website. They may receive your information as needed to provide their services:",
    ],
    items: [
      "Web3Forms, which processes form submissions and delivers them to us.",
      "Google, which provides tag management, advertising measurement and the map on our contact page.",
      "Hosting and content delivery providers that serve the website and its files.",
    ],
    after: [
      "We may also disclose information when the law requires it. Some of these providers may store or process information outside Canada, where it is subject to the laws of that country.",
      "Links to other websites, including our social media pages, are covered by those websites' own privacy policies.",
    ],
  },
  {
    heading: "How long we keep your information",
    paragraphs: [
      "We keep personal information only as long as needed for the purposes described above or as required by law, and then delete it.",
    ],
  },
  {
    heading: "Security",
    paragraphs: [
      "We take reasonable steps to protect your information. No method of transmitting or storing information is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    heading: "Your choices and rights",
    paragraphs: [
      "You can ask to see the personal information we hold about you, ask us to correct or delete it, or withdraw your consent to being contacted. Contact us using the details below.",
      "If you are not satisfied with our response, you can contact the Office of the Privacy Commissioner of Canada.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "We may update this policy from time to time. The current version is always on this page, with the date it was last updated.",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <Banner
        head={"Privacy Policy"}
        desc={"How we handle the information you share with us."}
      />

      <section className="container max-w-3xl pb-20 leading-7">
        <p className="text-sm text-slate-600">Last updated: {LAST_UPDATED}</p>
        <p className="mt-4">
          DSC Linx (&quot;we&quot;, &quot;us&quot;) respects your privacy. This
          policy explains what personal information we collect through this
          website, how we use it and the choices you have.
        </p>

        {SECTIONS.map((section) => (
          <div key={section.heading}>
            <h2 className="mt-10 mb-3 text-2xl font-semibold">
              {section.heading}
            </h2>
            {section.paragraphs.map((text) => (
              <p key={text} className="mt-3">
                {text}
              </p>
            ))}
            {section.items ? (
              <ul className="mt-3 list-disc pl-6 flex flex-col gap-2">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            {section.after?.map((text) => (
              <p key={text} className="mt-3">
                {text}
              </p>
            ))}
          </div>
        ))}

        <h2 className="mt-10 mb-3 text-2xl font-semibold">Contact us</h2>
        <ul className="flex flex-col gap-2">
          <li>
            Email:{" "}
            <Link className="underline" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </Link>
          </li>
          <li>
            Phone:{" "}
            <Link className="underline" href={PHONE.href}>
              {PHONE.label}
            </Link>
          </li>
          <li>Address: {ADDRESS}</li>
        </ul>
      </section>
    </>
  );
}
