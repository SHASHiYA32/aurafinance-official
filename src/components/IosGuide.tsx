import { Icon, type IconName } from './Icon';

const STEPS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'phone', title: 'Open it in Safari', text: 'Use Safari on your iPhone or iPad. Other browsers cannot add apps to the Home Screen on iOS.' },
  { icon: 'share', title: 'Tap the Share button', text: 'It is the square with an arrow pointing up, at the bottom of the screen (top on iPad).' },
  { icon: 'plus', title: 'Choose Add to Home Screen', text: 'Scroll the list if you do not see it. Turn on Open as Web App if it is offered, then tap Add.' },
  { icon: 'check', title: 'Open it from the new icon', text: 'Start AuraFinance from the Home Screen icon and set up your PIN there. The Safari tab keeps its own separate data.' },
];

/** Used in the download panel (compact) and in the #guide section of the page. */
export function IosGuide({ compact = false }: { compact?: boolean }) {
  return (
    <ol className={`guide-steps ${compact ? 'is-compact' : ''}`}>
      {STEPS.map((s, i) => (
        <li key={s.title}>
          <span className="g-num" aria-hidden="true">
            <Icon name={s.icon} size={compact ? 16 : 20} />
          </span>
          <div>
            <h4>
              <span className="g-count">{i + 1}.</span> {s.title}
            </h4>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
