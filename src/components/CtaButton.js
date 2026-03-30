import styles from './CtaButton.module.scss';

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3 8H13M13 8L9 4M13 8L9 12"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CtaButton({ children, href, onClick, className }) {
  const Tag = href ? 'a' : 'button';

  return (
    <Tag
      href={href}
      onClick={onClick}
      className={`${styles.btn} ${className || ''}`}
    >
      <span className={styles.gold} />
      <span className={styles.green} />
      <span className={styles.content}>
        <span className={styles.label}>{children}</span>
        <span className={styles.arrow}>
          <ArrowIcon />
        </span>
      </span>
    </Tag>
  );
}
