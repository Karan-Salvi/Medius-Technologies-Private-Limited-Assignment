import React from "react";
import "./Footer.css";
import Image from "next/image";

const Footer = () => {
  return (
    <>
      <footer>
        <div className="footer-container">
          {/* <!-- Left Section --> */}
          <div className="footer-section">
            <h3>Better</h3>
            <p>
              Better is a family of companies serving all your homeownership
              needs.
            </p>

            <p>
              <strong>Better</strong> <span>Mortgage</span>
              <br />
              We can’t wait to say “Welcome home.” Apply 100% online, with
              expert customer support.
            </p>

            <p>
              <strong>Better</strong> <span>Real Estate</span>
              <br />
              Connect with a local Better Real Estate Partner Agent to find out
              all the ways you can save.
            </p>

            <p>
              <strong>Better</strong> <span>Cover</span>
              <br />
              Shop, bundle, and save on insurance coverage for home, auto, life,
              and more.
            </p>

            <p>
              <strong>Better</strong> <span>Inspect</span>
              <br />
              Get free repair estimates, 24-hour turnarounds on reports, and
              rest easy with our 100-day inspection guarantee.
            </p>

            <p>
              <strong>Better</strong> <span>Settlement Services</span>
              <br />
              Get transparent rates when you shop for title insurance all in one
              convenient place.
            </p>
          </div>

          {/* <!-- Resources --> */}
          <div className="footer-section">
            <h4>Resources</h4>
            <ul>
              <li>
                <a href="#">Home affordability calculator</a>
              </li>
              <li>
                <a href="#">Mortgage calculator</a>
              </li>
              <li>
                <a href="#">Free mortgage calculator</a>
              </li>
              <li>
                <a href="#">Mortgage calculator with taxes</a>
              </li>
              <li>
                <a href="#">Mortgage calculator with PMI</a>
              </li>
              <li>
                <a href="#">Rent vs buy calculator</a>
              </li>
              <li>
                <a href="#">HELOC payment calculator</a>
              </li>
              <li>
                <a href="#">HELOC vs cash-out refinance calculator</a>
              </li>
              <li>
                <a href="#">Buy a home</a>
              </li>
              <li>
                <a href="#">Sell a home</a>
              </li>
              <li>
                <a href="#">Get home inspection</a>
              </li>
            </ul>
          </div>

          {/* <!-- Company --> */}
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li>
                <a href="#">About Us</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
              <li>
                <a href="#">Media</a>
              </li>
              <li>
                <a href="#">Partner With Us</a>
              </li>
              <li>
                <a href="#">Learning center</a>
              </li>
              <li>
                <a href="#">FAQs</a>
              </li>
              <li>
                <a href="#">Investor Relations</a>
              </li>
            </ul>
          </div>

          {/* <!-- Contact --> */}
          <div className="footer-section">
            <h4>Contact Us</h4>
            <ul>
              <li>
                <a href="mailto:hello@better.com">hello@better.com</a>
              </li>
              <li>
                <a href="tel:4155238837">415–523–8837</a>
              </li>
              <li>
                <a href="#">FAQ</a>
              </li>
              <li>
                <a href="#">Glossary</a>
              </li>
            </ul>

            <h4>Legal</h4>
            <ul>
              <li>
                <a href="#">NMLS Consumer Access</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Terms of Use</a>
              </li>
              <li>
                <a href="#">Disclosures & Licensing</a>
              </li>
              <li>
                <a href="#">Affiliated Business</a>
              </li>
              <li>
                <a href="#">Browser Disclaimer</a>
              </li>
              <div className="bottom-logo-cover">
                <div className="bottom-logo">
                  <Image
                    width={40}
                    height={35}
                    src="/images/home.webp"
                    alt="Equal Housing Lender"
                  />
                  <p>
                    Equal Housing <br /> Lender
                  </p>
                </div>
                <div className="bottom-logo">
                  <Image
                    width={40}
                    height={35}
                    src="/images/home.webp"
                    alt="Equal Housing Lender"
                  />
                  <p>
                    Equal Housing <br /> Opportunity
                  </p>
                </div>
              </div>
            </ul>
          </div>
        </div>

        {/* <!-- Bottom Logos --> */}
        <div className="footer-bottom">
          <div className="social-links" aria-label="Social media links">
            <a
              href="https://www.facebook.com/BetterMortgage"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#313131"
                strokeWidth="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="lucide lucide-facebook "
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a
              href="https://www.instagram.com/bettermortgage"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#313131"
                strokeWidth="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="lucide lucide-instagram "
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/bettermortgage"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#313131"
                strokeWidth="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="lucide lucide-linkedin "
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect width="4" height="12" x="2" y="9"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
          </div>

          <section
            className="disclaimer-text"
            aria-label="Mortgage promotion disclaimers and notices"
          >
            <p>
              <sup>1</sup> Better Mortgage’s One Day Mortgage™ promotion offers
              qualified customers who provide certain required financial
              information/documentation to Better Mortgage within 4 hours of
              locking a rate on a mortgage loan the opportunity to receive an
              underwriting determination from Better Mortgage within 24 hours of
              their rate lock. The underwriting determination is subject to
              customary terms, including fraud and anti-money laundering checks,
              that take place pre-closing and which may trigger additional
              required documentation from the customer. Better Mortgage does not
              guarantee that initial underwriting approval will result in a
              final underwriting approval. See
              <a
                href="https://better.com/one-day-mortgage-terms"
                target="_blank"
                rel="noopener noreferrer"
              >
                One Day Mortgage™ Terms and Conditions.
              </a>
            </p>
            <p>
              <sup>2</sup>Better Mortgage’s One Day HELOC™ promotion offers
              qualified customers who provide certain required financial
              information/documentation to Better Mortgage within 4 hours of
              locking a rate on a HELOC loan the opportunity to receive an
              underwriting determination from Better Mortgage within 24 hours of
              their rate lock. The underwriting determination is subject to
              customary terms, including fraud and anti-money laundering checks,
              that take place pre-closing and which may trigger additional
              required documentation from the customer. Better Mortgage does not
              guarantee that initial underwriting approval will result in final
              underwriting approval. See
              <a
                href="https://better.com/one-day-heloc-terms"
                target="_blank"
                rel="noopener noreferrer"
              >
                One Day Heloc™ Terms and Conditions.
              </a>
            </p>
            <p>
              <sup>3</sup>Assumes borrowers are eligible for the Automated
              Valuation Model (AVM) to calculate their home value, their loan
              amount is less than $400,000, all required documents are uploaded
              to their Better Mortgage online account within 24 hours of
              application, closing is scheduled for the earliest available date
              and time, and a notary is readily available. Funding timelines may
              vary and may be longer if an appraisal is required to calculate a
              borrower’s home value.
            </p>
          </section>

          <hr />

          <section
            className="footer-legal"
            aria-label="Legal disclaimers and notices"
          >
            <p>
              © 2025 Better Home & Finance Holding Company and/or its
              affiliates. Better is a family of companies. Better Mortgage
              Corporation provides home loans; Better Real Estate, LLC and
              Better Real Estate California Inc License # 02164055 provides real
              estate services; Better Cover, LLC sells insurance products; and
              Better Settlement Services provides title insurance services; and
              Better Inspect, LLC provides home inspection services. All rights
              reserved.
            </p>
            <p>
              Better BMC operates under the name Better Mortgage Corporation in
              New York.
            </p>
            <p>
              Home lending products offered by Better Mortgage Corporation.
              Better Mortgage Corporation is a direct lender. NMLS #330511. 1
              World Trade Center, 80th Floor, New York, NY 10007. Loans made or
              arranged pursuant to a California Finance Lenders Law License. Not
              available in all states. Equal Housing Lender.{" "}
              <a
                href="https://nmlsconsumeraccess.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                NMLS Consumer Access
              </a>
            </p>
            <p>
              Better Real Estate, LLC dba BRE, Better Home Services, BRE
              Services, LLC and Better Real Estate, and operating in the State
              of California through its wholly owned subsidiary Better Real
              Estate California Inc., is a licensed real estate brokerage and
              maintains its corporate headquarters at 325–41 Chestnut Street,
              Suite 826, Philadelphia, PA 19106. Here is a full listing of
              Better Real Estate, LLC’s{" "}
              <a
                href="https://better.com/license-numbers"
                target="_blank"
                rel="noopener noreferrer"
              >
                license numbers
              </a>
              . Better Real Estate, LLC provides access to real estate brokerage
              services via its nationwide network of partner brokerages and real
              estate agents (“Better Real Estate Partner Agents”). Equal Housing
              Opportunity. All rights reserved.
            </p>

            <p>
              <a
                href="https://www.dos.ny.gov/licensing/lawbooks/anti-discrimination.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                New York State Housing and Anti-Discrimination Notice
              </a>
            </p>

            <p>
              <a
                href="https://www.dos.ny.gov/licensing/lawbooks/standard-operating-procedures.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                New York Standard Operating Procedures
              </a>
            </p>

            <p>
              Texas Real Estate Commission:{" "}
              <a
                href="https://www.trec.texas.gov/consumer-protection"
                target="_blank"
                rel="noopener noreferrer"
              >
                Information About Brokerage Services
              </a>{" "}
              |{" "}
              <a
                href="https://www.trec.texas.gov/consumer-protection-notice"
                target="_blank"
                rel="noopener noreferrer"
              >
                Consumer Protection Notice
              </a>
            </p>

            <p>
              Better Settlement Services, LLC. 325–41 Chestnut Street, Suite
              803, Philadelphia, PA 19106.
            </p>

            <p>
              Homeowners insurance policies are offered through Better Cover,
              LLC, a Pennsylvania Resident Producer Agency. License #881593.
              325–41 Chestnut Street, Suite 807, Philadelphia, PA 19106.
            </p>

            <p>
              Insurance quotes and policies are offered through Better Cover,
              LLC. A Pennsylvania Resident Producer Agency. License #881593.
              Here is a full listing of Better Cover, LLC’s{" "}
              <a
                href="https://better.com/license-numbers"
                target="_blank"
                rel="noopener noreferrer"
              >
                license numbers
              </a>
              .
            </p>

            <p>
              Better Inspect, LLC maintains its corporate headquarters at 325–41
              Chestnut Street, Suite 846, Philadelphia, PA 19106.
            </p>

            <p>
              Better Mortgage Corporation, Better Real Estate, LLC, Better
              Settlement Services, LLC, Better Cover, LLC, Better Connect, and
              Better Inspect, LLC are separate operating subsidiaries of Better
              Home & Finance Holding Company. Each company is a separate legal
              entity operated and managed through its own management and
              governance structure as required by its state of incorporation,
              and applicable and legal and regulatory requirements. Products not
              available in all states.
            </p>

            <p>
              Any unauthorized use of any proprietary or intellectual property
              is strictly prohibited. All trademarks, service marks, trade
              names, logos, icons, and domain names are proprietary to Better
              Home & Finance Holding Company. Better Home & Finance Holding
              Company trademarks are federally registered with the U. S. Patent
              and Trademark Office. Better Cover is a registered trademark with
              the U.S. Patent and Trademark Office and is owned by Better Cover,
              LLC.
            </p>

            <p>
              Licensed by the Department of Financial Protection and Innovation
              under the California Residential Mortgage Lending Act
            </p>
          </section>
        </div>
      </footer>
    </>
  );
};

export default Footer;
