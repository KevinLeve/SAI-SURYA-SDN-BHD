import PageHero from "../components/PageHero";
import Seo from "../seo/Seo";
import { COMPANY } from "../constants/company";

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description="Read the Privacy Policy of SAI SURYA SDN BHD, outlining how we collect, use and protect information submitted through our website."
        path="/privacy-policy"
      />
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Last updated: January 2026"
      />
      <section className="section pt-0">
        <div className="container-px max-w-3xl prose-content space-y-8 text-steel-400 leading-relaxed text-sm">
          <p>
            SAI SURYA SDN BHD ("we", "our", "us") respects your privacy and is committed to
            protecting the personal information you share with us through this website.
          </p>

          <div>
            <h2 className="h3 !text-xl text-white mb-3">Information We Collect</h2>
            <p>
              When you submit an enquiry through our contact form, we may collect your name,
              company name, email address, phone number and any message you provide. We do not
              collect sensitive personal data through this website.
            </p>
          </div>

          <div>
            <h2 className="h3 !text-xl text-white mb-3">How We Use Your Information</h2>
            <p>
              Information submitted is used solely to respond to your enquiry, provide quotations,
              and coordinate scrap collection or recycling services. We do not sell or rent your
              information to third parties.
            </p>
          </div>

          <div>
            <h2 className="h3 !text-xl text-white mb-3">Cookies</h2>
            <p>
              This website may use minimal cookies to support core functionality and understand
              general site usage. No third-party advertising cookies are used.
            </p>
          </div>

          <div>
            <h2 className="h3 !text-xl text-white mb-3">Data Retention & Security</h2>
            <p>
              We retain enquiry information only as long as necessary to respond to your request
              and maintain business records, and take reasonable steps to protect it against
              unauthorised access.
            </p>
          </div>

          <div>
            <h2 className="h3 !text-xl text-white mb-3">Contact Us</h2>
            <p>
              For questions about this Privacy Policy, contact us at{" "}
              <a href={`mailto:${COMPANY.email}`} className="text-emerald-400">{COMPANY.email}</a>{" "}
              or {COMPANY.phone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
