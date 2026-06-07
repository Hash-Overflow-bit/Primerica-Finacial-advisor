import Link from "next/link";

export default function ProductsSection() {
  return (
    <section className="products-sec">
      <div className="products-sec__container">
        {/* Breadcrumb */}
        <div className="products-sec__breadcrumb">
          <Link href="/" className="products-sec__breadcrumb-link">
            Home
          </Link>
          <span className="products-sec__breadcrumb-separator">&gt;</span>
          <Link href="#" className="products-sec__breadcrumb-link">
            Reps
          </Link>
          <span className="products-sec__breadcrumb-separator">&gt;</span>
          <Link href="#" className="products-sec__breadcrumb-link">
            Florida
          </Link>
          <span className="products-sec__breadcrumb-separator">&gt;</span>
          <Link href="#" className="products-sec__breadcrumb-link">
            Boynton Beach
          </Link>
          <span className="products-sec__breadcrumb-separator">&gt;</span>
          <span className="products-sec__breadcrumb-current">
            Boynton Beach Life Insurance Representative Mariana Amilcar
          </span>
        </div>

        {/* Columns Grid */}
        <div className="products-sec__grid">
          {/* Left Column */}
          <div className="products-sec__col-left">
            <h2 className="products-sec__heading">
              FINANCIAL PRODUCTS, SERVICES AND REFERRALS
            </h2>
            <ul className="products-sec__list">
              <li className="products-sec__item">
                <div className="products-sec__item-header">
                  <svg
                    className="products-sec__check-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="products-sec__item-title">
                    Investments and Savings (U.S.)
                  </span>
                </div>
                <p className="products-sec__item-states">
                  Texas, Maryland, Delaware, Colorado, Florida, New York, Indiana
                </p>
              </li>

              <li className="products-sec__item">
                <div className="products-sec__item-header">
                  <svg
                    className="products-sec__check-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="products-sec__item-title">
                    Term Life Insurance (U.S.)
                  </span>
                </div>
                <p className="products-sec__item-states">
                  Florida, Illinois, Indiana, New York, Texas
                </p>
              </li>

              <li className="products-sec__item">
                <div className="products-sec__item-header">
                  <svg
                    className="products-sec__check-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="products-sec__item-title">
                    Identity Theft Protection (U.S.) | IDTheftDefense℠
                  </span>
                </div>
              </li>

              <li className="products-sec__item">
                <div className="products-sec__item-header">
                  <svg
                    className="products-sec__check-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="products-sec__item-title">
                    Pre-Paid Legal Services (U.S.) | Primerica Legal Protection Program™(PLPP)
                  </span>
                </div>
              </li>

              <li className="products-sec__item">
                <div className="products-sec__item-header">
                  <svg
                    className="products-sec__check-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="products-sec__item-title">
                    Vivint (U.S.) – Smart Home Automation | Home Security System
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Right Column */}
          <div className="products-sec__col-right">
            <div className="products-sec__rep-block">
              <h3 className="products-sec__rep-heading">
                PFS Investments Inc. Registered Representative:
              </h3>
              <div className="products-sec__rep-name-row">
                <span className="products-sec__rep-name">Mariana Amilcar</span>
                <a href="#" className="products-sec__broker-link">
                  FINRA's BrokerCheck
                </a>
              </div>
              <p className="products-sec__rep-states">
                Texas, Maryland, Delaware, Colorado, Florida, New York, Indiana
              </p>
            </div>

            <div className="products-sec__rep-block">
              <h3 className="products-sec__rep-heading">
                Life Insurance Representative (U.S.)
              </h3>
              <p className="products-sec__rep-states">
                Florida, Illinois, Indiana, New York, Texas
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
