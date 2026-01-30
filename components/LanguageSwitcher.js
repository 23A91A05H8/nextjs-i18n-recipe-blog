import Link from 'next/link';
import { useRouter } from 'next/router';

export default function LanguageSwitcher() {
  const router = useRouter();
  const { locales, locale, asPath } = router;

  return (
    <nav
      data-testid="language-switcher"
      style={{
        display: 'flex',
        gap: '12px',
        marginBottom: '20px',
        padding: '10px',
      }}
    >
      {locales.map((lng) => (
        <Link
          key={lng}
          href={asPath}
          locale={lng}
          style={{
            textDecoration: locale === lng ? 'underline' : 'none',
            fontWeight: locale === lng ? 'bold' : 'normal',
          }}
        >
          {lng.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
