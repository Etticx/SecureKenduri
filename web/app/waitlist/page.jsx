import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import './waitlist.css';

// Paste the Google Form's full link here: Send → link icon, untick "Shorten URL", so it looks like
// https://docs.google.com/forms/d/e/.../viewform (a forms.gle short link may not embed). Leave empty until ready.
// The page shows the form embedded below, plus a button to open it in Google Forms.
const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfE_Ses3Hfq9o3ZEJWnb2Y3tOdx05mVd0kLVTcKRvb0LPE1Ww/viewform';

// Google Forms embeds need ?embedded=true on the viewform link
const embedUrl = url => (url.includes('embedded=true') ? url : url + (url.includes('?') ? '&' : '?') + 'embedded=true');

export default function Page() {
  return (
    <div className="p-waitlist">
      <header className="hero">
        <div className="wrap">
          <Nav current="waitlist" />
          <div className="intro">
            <p className="eyebrow mono">Join the waitlist</p>
            <h1>Be the first to book, <span className="b">or be booked,</span> <span className="s">with SecureKenduri.</span></h1>
            <p className="lede">We are getting ready to launch. Tell us whether you are hosting an event or running a catering business, and we will let you know when SecureKenduri opens in your area.</p>
            <ul className="perks">
              <li><b>Hosts</b>Your deposit is held safely until the food arrives.</li>
              <li><b>Caterers</b>Ingredient money against receipts, and protection from last-minute cancellations.</li>
            </ul>
          </div>
        </div>
      </header>

      <section className="block">
        <div className="wrap">
          {FORM_URL ? (
            <>
              <iframe className="form" src={embedUrl(FORM_URL)} title="SecureKenduri waitlist form" loading="lazy">Loading the form…</iframe>
              <p className="alt"><a className="btn btn-ghost mono" href={FORM_URL} target="_blank" rel="noopener">Open the form in Google Forms <span aria-hidden="true">↗</span></a></p>
            </>
          ) : (
            <div className="soon">
              <p className="mono">Form coming soon</p>
              <p>The waitlist form will appear here shortly.</p>
            </div>
          )}
          <p className="note">SecureKenduri is a UiTM ENT600 student project and is not yet a live service. Caterer names, ratings and prices shown on this site are sample data for the prototype.</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
