import Image from "next/image";

export default function DisclosuresSection() {
  return (
    <section className="disclosures">
      <div className="disclosures__container">
        {/* Top Badges & Disclosures Summary Row */}
        <div className="disclosures__top-row">
          <div className="disclosures__badges">
            <div className="disclosures__badge-item">
              <Image
                src="/time_badge.png"
                alt="TIME America's Best Financial Services 2026"
                width={85}
                height={85}
                className="disclosures__badge-img"
              />
            </div>
            <div className="disclosures__badge-item">
              <Image
                src="/ibd_badge.png"
                alt="Investor's Business Daily Most Trusted Financial Companies 2022"
                width={85}
                height={85}
                className="disclosures__badge-img"
              />
            </div>
            <div className="disclosures__badge-item">
              <Image
                src="/ambest_badge.png"
                alt="AM Best A+ Rating Superior"
                width={100}
                height={55}
                className="disclosures__badge-img"
              />
            </div>
            <div className="disclosures__badge-item">
              <Image
                src="/forbes_badge.png"
                alt="Forbes America's Best Insurance Companies 2022"
                width={85}
                height={85}
                className="disclosures__badge-img"
              />
            </div>
          </div>

          <div className="disclosures__summary">
            <h2 className="disclosures__summary-heading">Disclosures</h2>
            <p className="disclosures__summary-text">
              <strong>Note:</strong> This website is for informational purposes only and should not
              be construed as a solicitation to sell or an offer of any of Primerica's products or
              services.
            </p>
          </div>
        </div>

        {/* Detailed Footnotes Divider */}
        <hr className="disclosures__divider" />

        {/* Footnotes List */}
        <div className="disclosures__footnotes">
          <p className="disclosures__footnote-item">
            <sup>1</sup>Primerica Representatives are independent contractors. Representatives are
            not licensed to sell all products in all states/provinces. Representatives may provide
            products and services only to individuals in those jurisdictions where they are licensed
            or approved. For more information, see{" "}
            <a href="#" className="disclosures__link">
              Primerica's Important Disclosures
            </a>
            .
          </p>

          <p className="disclosures__footnote-item">
            TIME.com, “TIME America’s Best Financial Services 2026,” February 5, 2026.
          </p>

          <p className="disclosures__footnote-item">
            Term life insurance provides a death benefit and its premiums increase after initial
            premium periods at certain ages. Term life insurance products and Common Sense Funds
            segregated fund products are underwritten by Primerica Life Insurance Company of Canada,
            Head Office: Suite 400 6985 Financial Drive, Mississauga, ON, L5N 0G3, Phone:
            905-812-2900. Not all products are available in all provinces. Securities offered by PFS
            Investments Inc., 1 Primerica Parkway, Duluth, GA 30099-0001; 770-381-1000, in the U.S.,
            and PFSL Investments Canada Ltd., Mutual Fund Dealer, 6985 Financial Drive, Suite 400,
            Mississauga, ON, L5N 0G3, 905-812-2900 in Canada.
          </p>

          <p className="disclosures__footnote-item">
            <strong>Investor's Business Daily #1 Most Trusted Life Insurance Company:</strong> Survey
            results are presented solely with respect to Primerica’s U.S. term life insurance
            business. Term life insurance underwritten by National Benefit Life Insurance Company,
            Home Office: Long Island City, NY in New York State; Primerica Life Insurance Company,
            Executive Offices: Duluth, GA in all other U.S. jurisdictions; and Primerica Life Insurance
            Company of Canada (Head Office: 6985 Financial Drive, Suite 400, Mississauga, ON, L5N
            0G3, Phone: 905-812-2900) in Canada.
          </p>

          <p className="disclosures__footnote-item">
            <strong>AM Best:</strong> The following Primerica life insurance companies have been
            rated A+ (Superior) by AM Best, as of January 22, 2025: Primerica Life Insurance
            Company, Primerica Life Insurance Company of Canada, and National Benefit Life
            Insurance Company. AM Best ratings range in order from the highest ratings as follows:
            A++, A+, A, A-, B++, B+, B, B-, C++, C+, C, C-, D, E, F. For the latest Best’s Credit
            Rating, access{" "}
            <a href="https://www.ambest.com" className="disclosures__link" target="_blank" rel="noopener noreferrer">
              www.ambest.com
            </a>
            .
          </p>

          <p className="disclosures__footnote-item">
            <strong>Forbes 2022 America’s Best Insurance Companies:</strong> Forbes.com, “Forbes 2022
            America’s Best Insurance Companies”, October 24, 2022.
          </p>

          <p className="disclosures__footnote-item">
            Home automation and security services offered by Vivint, Inc. in the United States. Under
            a referral program, representatives may refer individuals to Vivint. The products and
            services offered by the companies noted above may not be available in your jurisdiction
            or state. The products and services your Primerica representative may be able to offer
            also may be limited. Available products may be applied for and purchased separately.
            Please consult your local Primerica office or your Primerica representative for a listing
            of products and services available.
          </p>

          <p className="disclosures__footnote-item">
            <strong>IDTheftDefense℠</strong> is offered by contractual agreement between Primerica
            Client Services, Inc. and Prepaid Legal Services, Inc. d/b/a LegalShield ("LegalShield").
            ID Theft Defense is a product of LegalShield and provides access to identity theft
            protection and restoration services. Neither Legal Shield nor its officers, employees, or
            sales associates directly or indirectly provide identity theft protection, restoration
            services, or advice. Primerica Client Services, Inc. and its officers, employees and sales
            representatives do not directly or indirectly provide identity theft protection,
            restoration services, or advice. ID Theft Defense or certain product features or services
            may not be available in all U.S. States. See specific plan details for terms, coverage,
            conditions, and exclusions.
          </p>

          <p className="disclosures__footnote-item">
            In the U.S., securities and advisory services are offered by PFS Investments Inc., 1
            Primerica Parkway, Duluth, Georgia 30099-0001, member FINRA [
            <a href="https://www.finra.org" className="disclosures__link" target="_blank" rel="noopener noreferrer">
              www.finra.org
            </a>
            ]. PFS Investments Inc. conducts its advisory business under the name Primerica
            Advisors.
          </p>

          <p className="disclosures__footnote-item">
            <strong>Primerica Legal Protection Program:</strong> A legal services program offered by
            Pre-Paid Legal Services, Inc. (“PPLSI”) or its applicable subsidiary, through
            contractual agreement between Primerica Client Services, Inc. and PPLSI. Neither
            Primerica Client Services, Inc., nor its officers, employees or sales representatives
            directly or indirectly provide legal services, representation or advice. PPLSI provides
            access to legal services offered by a network of provider law firms through
            membership-based participation. Neither PPLSI nor its officers, employees or sales
            associates directly or indirectly provide legal services, representation or advice.
            Services and benefit availability may vary by state. See a plan contract for specific
            state of residence for complete terms, coverage, amounts, conditions and exclusions.
          </p>

          <div className="disclosures__group">
            <h4 className="disclosures__subheading">Mortgage Disclosures</h4>
            <p className="disclosures__footnote-item">
              Life-licensed Primerica representatives are agents of certain affiliated Primerica
              Companies. In New York, term life insurance products are underwritten by National
              Benefit Life Insurance Company, Home Office: Long Island City, New York. In the United
              States (except in New York), term life insurance products are underwritten by Primerica
              Life Insurance Company, Executive Offices: Duluth, Georgia. In Canada: Term life
              insurance products and Common Sense Funds segregated fund products are underwritten by
              Primerica Life Insurance Company of Canada, Head Office: Mississauga, Ontario. Not all
              products are available in all states or provinces. Securities offered by PFS
              Investments Inc., 1 Primerica Parkway, Duluth, GA 30099-0001; 770-381-1000, in the
              U.S., and PFSL Investments Canada Ltd., Mutual Fund Dealer, 6985 Financial Drive, Suite
              400, Mississauga, ON, L5N 0G3, 905-812-2900 in Canada.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
