import { Icon, Logo } from './Icon';

const COLORS = ['#7D90FF', '#A07CFF', '#FF7A97', '#52BDF0', '#F0B04C'];
const SHARES = [
  ['Housing', 38],
  ['Groceries', 22],
  ['Dining', 14],
  ['Transport', 12],
  ['Other', 14],
] as const;

function Tabs({ active }: { active: 'home' | 'budgets' }) {
  const slot = (name: 'home' | 'list' | 'budgets' | 'chart', icon: 'home' | 'list' | 'target' | 'chart') => (
    <i className={`m-tab ${active === name ? 'on' : ''}`}>
      <Icon name={icon} size={16} />
    </i>
  );
  return (
    <div className="m-tabs">
      {slot('home', 'home')}
      {slot('list', 'list')}
      <i className="m-add">
        <Icon name="plus" size={18} />
      </i>
      {slot('budgets', 'target')}
      {slot('chart', 'chart')}
    </div>
  );
}

function Status() {
  return (
    <div className="m-status">
      <span>9:41</span>
      <span className="m-island" />
      <span className="m-bat" />
    </div>
  );
}

function TopBar() {
  return (
    <div className="m-top">
      <div className="m-brand">
        <Logo size={20} />
        <b>AuraFinance</b>
      </div>
      <div className="m-burger">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

/** Dark phone: the Home screen. All figures are consistent: 18 days in, 58% spent, $1,285 left. */
export function HomePhone() {
  let acc = 0;
  return (
    <div className="phone">
      <div className="screen dark">
        <Status />
        <TopBar />
        <div className="m-body">
          <small className="m-mute">Good evening, Sam</small>
          <span className="m-label">LEFT TO SPEND</span>
          <strong className="m-hero">$1,285.00</strong>
          <div className="m-pills">
            <span className="pill in">In $3.2K</span>
            <span className="pill out">Out $1.7K</span>
            <span className="pill">$92 / day safe</span>
          </div>

          <div className="m-card">
            <div className="m-row">
              <b>December</b>
              <small className="m-mute">Day 18 of 31</small>
            </div>
            <div className="m-bar">
              <i style={{ width: '57%' }} />
            </div>
            <div className="m-row">
              <small className="m-soft">$1,715 of $3,000</small>
              <small className="m-acc">57%</small>
            </div>
            <svg viewBox="0 0 100 40" className="m-line" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="hg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#7D90FF" stopOpacity="0.35" />
                  <stop offset="1" stopColor="#7D90FF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 37 L100 5" stroke="#6F7194" strokeWidth="0.8" strokeDasharray="2 2.5" fill="none" />
              <path d="M0 38 C8 36 12 30 20 29 S32 27 40 22 S52 19 58 14 V40 H0 Z" fill="url(#hg)" />
              <path d="M0 38 C8 36 12 30 20 29 S32 27 40 22 S52 19 58 14" stroke="#7D90FF" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              <circle cx="58" cy="14" r="2" fill="#7D90FF" />
            </svg>
          </div>

          <div className="m-card m-split">
            <svg viewBox="0 0 36 36" className="m-donut" aria-hidden="true">
              <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#1C1C30" strokeWidth="4" />
              {SHARES.map(([, pct], i) => {
                const el = <circle key={i} cx="18" cy="18" r="15.9155" fill="none" stroke={COLORS[i]} strokeWidth="4" strokeDasharray={`${pct - 1.2} ${100 - pct + 1.2}`} strokeDashoffset={-acc} transform="rotate(-90 18 18)" />;
                acc += pct;
                return el;
              })}
            </svg>
            <ul className="m-legend">
              {SHARES.slice(0, 4).map(([n, pct], i) => (
                <li key={n}>
                  <i style={{ background: COLORS[i] }} />
                  <span>{n}</span>
                  <em>{pct}%</em>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Tabs active="home" />
      </div>
    </div>
  );
}

/** Light phone: the Budgets screen, including an over-budget category. */
export function BudgetPhone() {
  const rows = [
    { n: 'Groceries', spent: '$412', of: '$500', pct: 82, tone: '' },
    { n: 'Dining out', spent: '$218', of: '$200', pct: 100, tone: 'over' },
    { n: 'Transport', spent: '$96', of: '$250', pct: 38, tone: '' },
  ];
  return (
    <div className="phone">
      <div className="screen light">
        <Status />
        <TopBar />
        <div className="m-body">
          <b className="m-title">Budgets</b>
          <div className="m-card m-split">
            <svg viewBox="0 0 36 36" className="m-donut" aria-hidden="true">
              <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#E9E8F5" strokeWidth="4" />
              <circle cx="18" cy="18" r="15.9155" fill="none" stroke="url(#rg)" strokeWidth="4" strokeLinecap="round" strokeDasharray="57 43" transform="rotate(-90 18 18)" />
              <defs>
                <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#3F5BE8" />
                  <stop offset="1" stopColor="#7B4FE0" />
                </linearGradient>
              </defs>
              <text x="18" y="19.5" textAnchor="middle" fontSize="7" fontWeight="700" fill="#15152B">
                57%
              </text>
            </svg>
            <div className="m-bud">
              <span className="m-label">DECEMBER BUDGET</span>
              <strong>$3,000</strong>
              <span className="pill good">$1,285 left</span>
            </div>
          </div>
          <div className="m-card">
            {rows.map((r) => (
              <div className="m-cat" key={r.n}>
                <div className="m-row">
                  <b>{r.n}</b>
                  <small className={r.tone === 'over' ? 'm-bad' : 'm-mute'}>{r.tone === 'over' ? 'Over by $18' : `${r.spent} of ${r.of}`}</small>
                </div>
                <div className="m-bar">
                  <i className={r.tone} style={{ width: `${r.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <Tabs active="budgets" />
      </div>
    </div>
  );
}
