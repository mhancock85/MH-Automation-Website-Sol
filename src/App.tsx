import { useRef } from "react";
import heroArt from "./brand/listing-hero.svg?no-inline";

const EMAIL = "mark@mhautomation.co.uk";

const invoices = [
  { id: "1041", ledger: "240.00", bank: "240.00" },
  { id: "1042", ledger: "4,860.00", bank: "4,860.00" },
  { id: "1043", ledger: "2,315.50", bank: "2,135.50", difference: "180.00" },
  { id: "1044", ledger: "1,200.00", bank: "1,200.00" },
];

const services = [
  {
    title: "Remove repetitive finance work",
    copy: "Typing the card statement into a journal, copying charts into the board pack, checking the bank rec line by line: we automate jobs like these. Your team still decides on anything that does not match.",
    result: "Totals checked before you see them",
  },
  {
    title: "Fix the work taking too long",
    copy: "When a quote is approved, the customer, address and price carry over to the invoice. Nobody types them twice.",
    result: "Quote details entered once",
  },
  {
    title: "Build tools your business can use",
    copy: "The pricing spreadsheet only one person understands becomes a page the whole team can use, with the same sums behind it.",
    result: "One price, whoever quotes it",
  },
];

const steps = [
  {
    title: "Find the slow jobs",
    copy: "We look at how you work today and list where time, money and information get stuck.",
    output: "A list of jobs worth automating",
  },
  {
    title: "Build the system",
    copy: "We build the automation around the tools your team already uses.",
    output: "Working automation",
  },
  {
    title: "Test it and train your team",
    copy: "We test it on your real work, show your team how to use it and fix what comes up until it is reliable.",
    output: "Trained team",
  },
];

const promises = [
  "Controls and human review built in",
  "Built around the tools you already use",
  "Mark is accountable for the work",
];

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span className={light ? "brand-mark brand-mark--light" : "brand-mark"}>
      <span className="brand-mark__monogram">mh</span> <span className="brand-mark__word">automation</span>
    </span>
  );
}

/** A fine pen tick for something matched or checked. Status only, never decoration, so it always has a label. */
function Tick({ label }: { label: string }) {
  return (
    <svg className="tick" viewBox="0 0 24 24" role="img" aria-label={label}>
      <path d="M3.5 12.8Q5 13.4 7.2 19.1C9 16.1 10.3 12.8 12.4 10.6Q16.5 5.6 20.8 3.2" />
    </svg>
  );
}

function InvoiceChecks() {
  return (
    <div className="checks">
      <div className="table-scroll">
        <div className="table-scroll__view" role="region" aria-label="Invoice checks table" tabIndex={0}>
          <table className="ledger">
            <caption>
              <span className="ledger__caption">
                <span className="ledger__title">Invoice checks</span> <span>Example figures in GBP</span>
              </span>
            </caption>
            <thead>
              <tr>
                <th scope="col">Invoice</th>
                <th scope="col">Ledger</th>
                <th scope="col">Bank</th>
                <th scope="col">Difference</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map(({ id, ledger, bank, difference }) => (
                <tr key={id}>
                  <th scope="row">{id}</th>
                  <td>{ledger}</td>
                  <td>{bank}</td>
                  {difference ? <td className="exception">{difference}</td> : <td><Tick label="Matched" /></td>}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Total</th>
                <td>8,615.50</td>
                <td>8,435.50</td>
                <td className="exception">180.00</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
      <p className="ledger-reason"><span className="highlight">1043 needs review. Were two digits swapped?</span></p>
      <p className="fig-note">
        Invoices 1041, 1042 and 1044 match. On 1043 the ledger is £180.00 above the bank, so a person checks it.
      </p>
    </div>
  );
}

function App() {
  // A native dialog keeps focus inside, closes on Escape and returns focus to the button that opened it.
  const dialog = useRef<HTMLDialogElement>(null);
  const openForm = () => dialog.current?.showModal();
  const closeForm = () => dialog.current?.close();

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      {/* No id="top" here: the bar is always on screen, so a link to it would not scroll. "#top" alone goes to the top of the page. */}
      <header className="nav-wrap">
        <a href="#top" className="nav-brand" aria-label="mh automation home"><BrandMark /></a>
        {/* Two buttons so the Tab order matches what is seen: beside the logo on phones, after the links on wider screens. */}
        <button className="button button--primary nav-action-phone" type="button" onClick={openForm}>Free review</button>
        <nav className="nav-links" aria-label="Main">
          <a href="#services">What we automate</a>
          <a href="#process">How it works</a>
          <a href="#about">About</a>
        </nav>
        <button className="button button--primary nav-action" type="button" onClick={openForm}>Book a free review</button>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero hero--art">
          <h1>Close the month without the copy and paste.</h1>
          <p className="hero__lead">
            Reporting, reconciliations and data processing, automated with checks you can see. The decisions stay
            with your team.
          </p>
          <div className="hero__actions">
            <button className="button button--primary" type="button" onClick={openForm}>
              Book your free automation review
            </button>
            <a className="text-link" href="#services">See what we automate</a>
          </div>
          <p className="hero__byline">
            You will speak to Mark Hancock, a chartered management accountant (ACMA, CGMA).
          </p>
          <img className="hero__art" src={heroArt} alt="" />
        </section>

        <section className="section" id="services">
          <div className="section-heading">
            <h2>What we take off your desk</h2>
            <p>We start with finance, then move on to the admin that slows everyone else down.</p>
          </div>
          <div className="service-list">
            {services.map((service, index) => (
              <article className={index === 0 ? "service service--lead" : "service"} key={service.title}>
                <h3>{service.title}</h3>
                <div>
                  <p>{service.copy}</p>
                  <p className="service__result">{service.result}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Kept below the services on purpose: Mark does not want the table on the opening screen. */}
        <section className="section">
          <div className="section-heading">
            <h2>What a check looks like</h2>
            <p>The system matches what it can. Anything that does not agree goes to a person.</p>
          </div>
          <InvoiceChecks />
        </section>

        <section className="section" id="process">
          <div className="section-heading">
            <h2>How it works</h2>
            <p>You will know what we are building, why, and how we will measure whether it worked.</p>
          </div>
          <ol className="process-list" role="list">
            {steps.map((step, index) => (
              <li className="process-step" key={step.title}>
                <span className="process-step__number" aria-hidden="true">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </div>
                <div className="process-step__output"><span>You get</span>{step.output}</div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section about" id="about">
          <h2>You work directly with Mark</h2>
          <div>
            <p className="lead">
              Mark Hancock is a chartered management accountant who builds finance systems and automation.
            </p>
            <p>
              Every job starts with what you want to achieve, how the work is done now and which checks have to stay.
              Your team will understand what we build and be able to check it themselves.
            </p>
            <ul className="points" role="list">
              {promises.map((promise) => <li key={promise}>{promise}</li>)}
            </ul>
            <a className="text-link" href={`mailto:${EMAIL}?subject=Let%27s%20talk%20automation`}>Email Mark</a>
          </div>
        </section>

        <section className="on-ink contact" id="contact">
          <div className="section">
            <div className="section-heading">
              <h2>Bring me the job everyone avoids</h2>
              <p>
                In a free review we look at one job, work out what is realistic to automate and agree the next step.
                I will not give you a hard sell.
              </p>
            </div>
            <button className="button button--primary" type="button" onClick={openForm}>
              Book your free automation review
            </button>
            <a className="text-link contact__email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <BrandMark light />
        <p>Finance automation and admin tools for growing businesses, with the checks built in.</p>
        <div>
          <a href="#top">Back to top</a>
          <span>Grow the business. Lose the busywork.</span>
          <span>© {new Date().getFullYear()} MH Automation</span>
        </div>
      </footer>

      <dialog
        ref={dialog}
        className="enquiry-dialog"
        aria-labelledby="enquiry-title"
        onClick={(event) => { if (event.target === event.currentTarget) closeForm(); }}
      >
        <div className="enquiry-dialog__top">
          <h2 id="enquiry-title">What is taking too long?</h2>
          <button className="button" type="button" onClick={closeForm}>Close</button>
        </div>
        <p className="enquiry-dialog__intro">
          This form is not open yet. For now, email{" "}
          <a href={`mailto:${EMAIL}?subject=Free%20automation%20review`}>{EMAIL}</a> and tell Mark about the report,
          reconciliation or admin job you would like off your desk.
        </p>
        {/* Submissions are switched off until the enquiry workflow in README.md is built. */}
        <form className="enquiry-form" onSubmit={(event) => event.preventDefault()}>
          <div className="enquiry-form__row">
            <label><span>Your name</span><input type="text" name="name" autoComplete="name" required /></label>
            <label><span>Email address</span><input type="email" name="email" autoComplete="email" required /></label>
          </div>
          <label><span>What would you like to improve?</span><textarea name="message" rows={4} required /></label>
          <button className="button" type="submit" disabled>Online enquiries opening soon</button>
        </form>
      </dialog>
    </>
  );
}

export default App;
