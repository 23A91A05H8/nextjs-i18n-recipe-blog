import { appWithTranslation } from 'next-i18next';
import LanguageSwitcher from '../components/LanguageSwitcher';
import '../styles/globals.css';

function MyApp({ Component, pageProps }) {
  return (
    <>
      <LanguageSwitcher />
      <Component {...pageProps} />
    </>
  );
}

export default appWithTranslation(MyApp);
