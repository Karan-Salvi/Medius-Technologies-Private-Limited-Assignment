import React from "react";
import "./Testimonial.css";

const Testimonial = () => {
  return (
    <>
      <main className="main-testimonial-container">
        <section
          className="container"
          role="main"
          aria-label="Customer testimonials section"
        >
          <section
            aria-labelledby="testimonial-heading"
            className="testimonial-video"
            tabIndex="0"
            aria-describedby="testimonial-text"
          >
            <video
              preload="metadata"
              muted
              loop
              playsInline
              src="https://www.youtube.com/shorts/pKy7cNtaJ0c?feature=share"
            >
              {/* <!-- The video is decorative here --> */}
            </video>
            <div className="play-icon" aria-hidden="true"></div>
            <div id="testimonial-text" className="testimonial-text">
              I used Better three years ago for my primary residence and just
              now for my vacation home. Very simple process. Each time it took
              about two weeks to close.
            </div>
            <div className="testimonial-footer">
              Paul — Better Mortgage customer
            </div>
          </section>

          <aside className="content-right">
            <h1 id="testimonial-heading" className="heading">
              Find out why we’re better.
            </h1>
            <button className="btn-primary" type="button">
              See all our stories
            </button>
            <div
              className="trustpilot-rating"
              aria-label="Trustpilot rating: Excellent 4.4 out of 5"
            >
              <svg
                className="trustpilot-icon"
                viewBox="0 0 48 48"
                aria-hidden="true"
                focusable="false"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M23.64 6.09a1 1 0 0 1 1.73 0l4.07 8.25 9.14 1.33a1 1 0 0 1 .55 1.7l-6.61 6.44 1.56 9.12a1 1 0 0 1-1.44 1.05L24 31l-8.18 4.3a1 1 0 0 1-1.44-1.05l1.56-9.12-6.61-6.44a1 1 0 0 1 .55-1.7l9.13-1.33 4.07-8.25z" />
              </svg>
              <span>
                <strong>Trustpilot</strong>
              </span>
              <span className="trustpilot-excellent">Excellent</span>
              <span aria-hidden="true" style={{ color: "#737373" }}>
                4.4
              </span>
              <span style={{ color: "#737373" }}>out of 5</span>
            </div>
          </aside>
        </section>
        <nav
          className="container"
          aria-label="Switch testimonials"
          style={{
            marginTop: 0,
            gap: "24px",
            justifyContent: "flex-start",
          }}
        >
          <button
            className="testimonial-button"
            type="button"
            aria-pressed="true"
            aria-label="Testimonial from Paul"
          >
            Paul
          </button>
          <button
            className="testimonial-button"
            type="button"
            aria-pressed="false"
            aria-label="Testimonial from Amanda"
          >
            Amanda
          </button>
          <button
            className="testimonial-button"
            type="button"
            aria-pressed="false"
            aria-label="Testimonial from Tiara"
          >
            Tiara
          </button>
        </nav>
      </main>
    </>
  );
};

export default Testimonial;
