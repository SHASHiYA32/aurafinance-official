import { DownloadButton } from '@/components/DownloadButton';
import { Icon, Logo, type IconName } from '@/components/Icon';
import { IosGuide } from '@/components/IosGuide';
import { WEB_PORTAL_URL } from '@/data/releases';
import { BudgetPhone, HomePhone } from '@/components/PhoneMock';
import { Reveal } from '@/components/Reveal';

const features: { icon: IconName; title: string; text: string }[] = [
  { icon: 'pie', title: 'Reports that explain', text: 'See what you spent by category and which ones ran over, month by month.' },
  { icon: 'target', title: 'Budgets with a verdict', text: 'Set a limit per category. At month end you see what went over and what you saved.' },
  { icon: 'card', title: 'Card payments, no card data', text: 'Paste a bank message and AuraFinance logs the amount and merchant. The number, CVV and expiry are dropped.' },
  { icon: 'repeat', title: 'Recurring payments', text: 'Rent, subscriptions and salary post themselves on schedule.' },
  { icon: 'upload', title: 'CSV in and out', text: 'Bring your history in from a spreadsheet, or export it when you need it.' },
  { icon: 'lock', title: 'Locked by default', text: 'A PIN, optional biometrics and an encrypted vault on your phone.' },
];
const faqs = [
  ['Does AuraFinance store my card number?', 'No. When you add a card payment only the amount, merchant and date are kept. Card numbers, CVV and expiry are removed before anything is saved.'],
  ['Where is my data kept?', 'On your phone, in an encrypted file. Cloud backup is optional and Pro only; it is encrypted with a passphrase that only you know.'],
  ['What happens if I stop using the app?', 'Cloud backups of free accounts are deleted after two months without activity.'],
  ['Which phones are supported?', 'Android today. iOS is coming. Older Android versions are listed in the download panel.'],
  ['Will I be told about updates?', 'Yes. The app shows a notice when a new version is ready.'],
];

export default function Home() {
  return (
    <main id="top">
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <Reveal><span className="eyebrow">Personal finance</span></Reveal>
            <Reveal delay={60}><h1>Know where your money <span>went.</span></h1></Reveal>
            <Reveal delay={120}><p className="lead">Track income and spending, set budgets, and get a clear report at the end of the month. Quiet design, no noise.</p></Reveal>
            <Reveal delay={180}>
              <div className="cta-row">
                <DownloadButton>Download the app</DownloadButton>
                <a className="btn btn-ghost" href="#features">See features</a>
              </div>
              <p className="hero-note">Free to use. Android now, iOS soon.</p>
            </Reveal>
          </div>
          <div className="phones" aria-hidden="true">
            <HomePhone />
            <BudgetPhone />
          </div>
        </div>
      </section>

      <section className="block" id="features">
        <div className="wrap">
          <Reveal><span className="eyebrow">Features</span><h2 className="h2">Everything for the money you actually move</h2></Reveal>
          <div className="grid3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 60}>
                <div className="feat">
                  <span className="ico"><Icon name={f.icon} /></span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal><span className="eyebrow">How it works</span><h2 className="h2">Three steps, then it runs itself</h2></Reveal>
          <div className="steps">
            {[
              ['Add what comes in and goes out', 'Type it, paste a bank message, or import a CSV.'],
              ['Set a budget per category', 'Pick the limits that fit your month.'],
              ['Read the report', 'See the overspent categories and how much you saved.'],
            ].map(([t, p], i) => (
              <Reveal key={t} delay={i * 80}><div className="step"><h3>{t}</h3><p>{p}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="block" id="guide" style={{ paddingTop: 0 }}>
        <div className="wrap guide">
          <Reveal>
            <span className="eyebrow">iPhone and iPad</span>
            <h2 className="h2">Add AuraFinance to your Home Screen</h2>
            <p className="lead">There is no App Store version yet. Open the web app in Safari and add it to your Home Screen. It then opens full screen like any other app.</p>
            <div className="cta-row">
              <a className="btn btn-primary" href={WEB_PORTAL_URL} target="_blank" rel="noopener noreferrer">
                <Icon name="external" size={18} />
                Open web portal
              </a>
            </div>
            <p className="hero-note">Works on Android too: open the same address in Chrome and choose Install app.</p>
          </Reveal>
          <Reveal delay={100}>
            <IosGuide />
          </Reveal>
        </div>
      </section>

      <section className="block" id="privacy">
        <div className="wrap privacy">
          <Reveal>
            <span className="eyebrow">Privacy</span>
            <h2 className="h2">Reads the payment. Forgets the card.</h2>
            <p className="lead">Bank messages often carry card details. AuraFinance pulls out the amount and the merchant and throws the rest away before saving.</p>
            <ul className="ticks">
              {['Card number, CVV and expiry are never stored', 'Data sits in an encrypted vault on your phone', 'PIN lock with escalating delay after wrong tries', 'Cloud backup is end-to-end encrypted'].map((t) => (
                <li key={t}><Icon name="check" size={20} />{t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <div className="sms" aria-label="Example of a card message being cleaned">
              <span className="tag-line">Message you paste</span>
              <div className="raw">Card ending 4821 charged $24.50 at Green Bean Cafe. CVV 123, exp 08/29.</div>
              <span className="arrow"><Icon name="arrow" style={{ transform: 'rotate(90deg)' }} /></span>
              <div className="kept"><div><b>Green Bean Cafe</b><small>Dining · today</small></div><b>−$24.50</b></div>
              <p className="never">The card digits, CVV and expiry are discarded.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="block" id="pricing" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal><span className="eyebrow">Pricing</span><h2 className="h2">Free to track. Pro to keep it safe.</h2></Reveal>
          <div className="plans">
            <Reveal>
              <div className="plan">
                <h3>Free</h3>
                <div className="price">$0</div>
                <ul>
                  {['Unlimited transactions', 'Budgets and reports', 'Recurring payments', 'Encrypted on-device vault'].map((t) => <li key={t}><Icon name="check" size={18} />{t}</li>)}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="plan pro">
                <h3>Pro</h3>
                <div className="price">$3.99<small> / month</small></div>
                <small style={{ opacity: 0.8 }}>or $29.99 / year</small>
                <ul>
                  {['Everything in Free', 'Cloud backup and restore after reinstall', 'Report and CSV export', 'Your data kept beyond two months idle'].map((t) => <li key={t}><Icon name="check" size={18} />{t}</li>)}
                </ul>
              </div>
            </Reveal>
          </div>
          <p className="fine">Prices shown in USD.</p>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="soon">
              <div><h2>Family planning</h2><p>Shared budgets and goals for the people you live with.</p></div>
              <span className="pill">Coming soon</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="block" id="faq" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal><span className="eyebrow">FAQ</span><h2 className="h2">Questions, answered</h2></Reveal>
          <div className="faq">
            {faqs.map(([q, a]) => (
              <details key={q}><summary>{q}<Icon name="chevron" size={20} /></summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="final">
        <Reveal>
          <h2>Get your month under control.</h2>
          <p>Download AuraFinance and start with a clean slate.</p>
          <DownloadButton variant="light">Download the app</DownloadButton>
        </Reveal>
      </section>

      <footer className="footer">
        <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Logo size={24} /> AuraFinance</span>
        <span>Built by <a href="https://dev-dynamo-official.vercel.app" target="_blank" rel="noopener noreferrer">DevDynamo</a></span>
      </footer>
    </main>
  );
}
