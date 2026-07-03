import PageHero from "../components/PageHero";
import Seo from "../seo/Seo";
import { COMPANY } from "../constants/company";

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms of Service"
        description="Read the Terms of Service for SAI SURYA SDN BHD's website and industrial scrap recycling and waste management services."
        path="/terms"
      />
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description="Last updated: January 2026"
      />
      <section className="section pt-0">
        <div className="container-px max-w-3xl space-y-8 text-steel-400 leading-relaxed text-sm">
          <div>
            <h2 className="h3 !text-xl text-white mb-3">Acceptance of Terms</h2>
            <p>
              By accessing this website, you agree to these Terms of Service. If you do not agree,
              please discontinue use of the site.
            </p>
          </div>

          <div>
            <h2 className="h3 !text-xl text-white mb-3">Use of Website</h2>
            <p>
              Content on this website is provided for general information about SAI SURYA SDN
              BHD's services and is not a binding offer. Service pricing and availability are
              confirmed directly with our team.
            </p>
          </div>

          <div>
            <h2 className="h3 !text-xl text-white mb-3">Service Enquiries</h2>
            <p>
              Submitting an enquiry through this website does not constitute a service agreement.
              All collection and recycling services are confirmed through direct communication and,
              where applicable, a formal agreement between SAI SURYA SDN BHD and the client.
            </p>
          </div>

          <div>
            <h2 className="h3 !text-xl text-white mb-3">Intellectual Property</h2>
            <p>
              All content, branding and imagery on this website are the property of SAI SURYA SDN
              BHD unless otherwise stated, and may not be reproduced without permission.
            </p>
          </div>

          <div>
            <h2 className="h3 !text-xl text-white mb-3">Limitation of Liability</h2>
            <p>
              SAI SURYA SDN BHD is not liable for any indirect or consequential loss arising from
              use of this website. Information is provided in good faith and kept up to date where
              reasonably possible.
            </p>
          </div>

          <div>
            <h2 className="h3 !text-xl text-white mb-3">Contact</h2>
            <p>
              For questions about these Terms, contact us at{" "}
              <a href={`mailto:${COMPANY.email}`} className="text-emerald-400">{COMPANY.email}</a>{" "}
              or {COMPANY.phone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
