"use client";
import { PiFileTextFill, PiPlantFill, PiHandshakeFill } from "react-icons/pi";
import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../lib/firebase";
import LoginModal from "../../components/LoginModal";

export default function ChoosePlan() {
  const [selectedPlan, setSelectedPlan] = useState("monthly");
  const [openFaq, setOpenFaq] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthChecked(true);
    });
    return () => unsubscribe();
  }, []);

  const ctaText =
    selectedPlan === "yearly"
      ? "Start your free 7-day trial"
      : "Start your first month";

  const handleLoginSuccess = async (user) => {
    try {
      const idToken = await user.getIdToken();

      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          plan: selectedPlan,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to start checkout.");
      }

      window.location.href = data.url;
    } catch (error) {
      console.error("Checkout failed:", error);
    }
  };

  return (
    <>
      <main className="pricing">
        <div className="pricing__intro">
          <section className="pricing__hero">
            <div className="pricing__hero-content">
              <h1>Get unlimited access to many amazing books to read</h1>

              <p>Turn ordinary moments into amazing learning opportunities</p>

              <div className="pricing__hero-illustration">
                <img
                  src="/assets/pricing-top.png"
                  alt="Illustration of a person holding a card"
                />
              </div>
            </div>
          </section>
          <div className="pricing__cta-wrap">
            <button
              className="pricing__cta"
              onClick={() => {
                if (!authChecked) return;

                if (user) {
                  handleLoginSuccess(user);
                } else {
                  setShowLoginModal(true);
                }
              }}
            >
              {ctaText}
            </button>{" "}
            <p className="pricing__cta-guarantee">
              {selectedPlan === "yearly"
                ? "Cancel your trial at any time before it ends, and you won’t be charged."
                : "30-day money back guarantee, no questions asked."}
            </p>
          </div>
          <section className="pricing__benefits">
            <div className="pricing__benefit">
              <PiFileTextFill />
              <p>
                <b>Key ideas in few min</b> with many books to read
              </p>
            </div>

            <div className="pricing__benefit">
              <PiPlantFill />
              <p>
                <b>3 million</b> people growing with Summarist everyday
              </p>
            </div>

            <div className="pricing__benefit">
              <PiHandshakeFill />
              <p>
                <b>Precise recommendations</b> collections curated by experts
              </p>
            </div>
          </section>

          <section className="pricing__plans">
            <h2>Choose the plan that fits you</h2>

            <button
              className={`pricing__plan ${
                selectedPlan === "yearly" ? "pricing__plan--selected" : ""
              }`}
              onClick={() => setSelectedPlan("yearly")}
              aria-pressed={selectedPlan === "yearly"}
            >
              <span className="pricing__plan-radio">
                <span
                  className={
                    selectedPlan === "yearly" ? "pricing__plan-radio-dot" : ""
                  }
                ></span>
              </span>

              <span className="pricing__plan-content">
                <strong>Premium Plus Yearly</strong>
                <span className="pricing__plan-price">$99.99/year</span>
                <span className="pricing__plan-description">
                  7-day free trial included
                </span>
              </span>
            </button>
            <div className="pricing__plan-divider">
              <span>or</span>
            </div>

            <button
              className={`pricing__plan ${
                selectedPlan === "monthly" ? "pricing__plan--selected" : ""
              }`}
              onClick={() => setSelectedPlan("monthly")}
              aria-pressed={selectedPlan === "monthly"}
            >
              <span className="pricing__plan-radio">
                <span
                  className={
                    selectedPlan === "monthly" ? "pricing__plan-radio-dot" : ""
                  }
                ></span>
              </span>

              <span className="pricing__plan-content">
                <strong>Premium Monthly</strong>
                <span className="pricing__plan-price">$9.99/month</span>
                <span className="pricing__plan-description">
                  No trial included
                </span>
              </span>
            </button>
          </section>
          <div className="pricing__cta-release-space" aria-hidden="true"></div>
        </div>
        <section className="pricing__faq">
          <div className="pricing__faq-item">
            <button
              className="pricing__faq-question"
              onClick={() => setOpenFaq(openFaq === 0 ? null : 0)}
              aria-expanded={openFaq === 0}
            >
              <span>How does the free 7-day trial work?</span>
              <span
                className={`pricing__faq-arrow ${
                  openFaq === 0 ? "pricing__faq-arrow--open" : ""
                }`}
              ></span>
            </button>

            {openFaq === 0 && (
              <p className="pricing__faq-answer">
                Begin your complimentary 7-day trial with a Summarist annual
                membership. You are under no obligation to continue your
                subscription, and you will only be billed when the trial period
                expires. With Premium access, you can learn at your own pace and
                as frequently as you desire, and you may terminate your
                subscription prior to the conclusion of the 7-day free trial.
              </p>
            )}
          </div>

          <div className="pricing__faq-item">
            <button
              className="pricing__faq-question"
              onClick={() => setOpenFaq(openFaq === 1 ? null : 1)}
              aria-expanded={openFaq === 1}
            >
              <span>
                Can I switch subscriptions from monthly to yearly, or yearly to
                monthly?
              </span>
              <span
                className={`pricing__faq-arrow ${
                  openFaq === 1 ? "pricing__faq-arrow--open" : ""
                }`}
              ></span>
            </button>

            {openFaq === 1 && (
              <p className="pricing__faq-answer">
                While an annual plan is active, it is not feasible to switch to
                a monthly plan. However, once the current month ends,
                transitioning from a monthly plan to an annual plan is an
                option.
              </p>
            )}
          </div>

          <div className="pricing__faq-item">
            <button
              className="pricing__faq-question"
              onClick={() => setOpenFaq(openFaq === 2 ? null : 2)}
              aria-expanded={openFaq === 2}
            >
              <span>What's included in the Premium plan?</span>
              <span
                className={`pricing__faq-arrow ${
                  openFaq === 2 ? "pricing__faq-arrow--open" : ""
                }`}
              ></span>
            </button>

            {openFaq === 2 && (
              <p className="pricing__faq-answer">
                Premium membership provides you with the ultimate Summarist
                experience, including unrestricted entry to many best-selling
                books high-quality audio, the ability to download titles for
                offline reading, and the option to send your reads to your
                Kindle.
              </p>
            )}
          </div>

          <div className="pricing__faq-item">
            <button
              className="pricing__faq-question"
              onClick={() => setOpenFaq(openFaq === 3 ? null : 3)}
              aria-expanded={openFaq === 3}
            >
              <span>Can I cancel during my trial or subscription?</span>
              <span
                className={`pricing__faq-arrow ${
                  openFaq === 3 ? "pricing__faq-arrow--open" : ""
                }`}
              ></span>
            </button>

            {openFaq === 3 && (
              <p className="pricing__faq-answer">
                You will not be charged if you cancel your trial before its
                conclusion. While you will not have complete access to the
                entire Summarist library, you can still expand your knowledge
                with one curated book per day.
              </p>
            )}
          </div>
        </section>
      </main>

      <footer className="pricing__footer">
        <div className="pricing__footer-columns">
          <div className="pricing__footer-column">
            <h3>Actions</h3>
            <a href="#">Summarist Magazine</a>
            <a href="#">Cancel Subscription</a>
            <a href="#">Help</a>
            <a href="#">Contact us</a>
          </div>

          <div className="pricing__footer-column">
            <h3>Useful Links</h3>
            <a href="#">Pricing</a>
            <a href="#">Summarist Business</a>
            <a href="#">Gift Cards</a>
            <a href="#">Authors &amp; Publishers</a>
          </div>

          <div className="pricing__footer-column">
            <h3>Company</h3>
            <a href="#">About</a>
            <a href="#">Careers</a>
            <a href="#">Partners</a>
            <a href="#">Code of Conduct</a>
          </div>

          <div className="pricing__footer-column">
            <h3>Other</h3>
            <a href="#">Sitemap</a>
            <a href="#">Legal Notice</a>
            <a href="#">Terms of Service</a>
            <a href="#">Privacy Policies</a>
          </div>
        </div>

        <p className="pricing__footer-copyright">Copyright © 2023 Summarist.</p>
      </footer>
      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
}
