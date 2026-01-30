import Head from 'next/head';
import Image from 'next/image';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { getFeaturedRecipes } from '../lib/cms';
import NewsletterForm from '../components/NewsletterForm';

export default function Home({ recipes }) {
  const { t } = useTranslation('common');

  return (
    <main style={{ padding: '40px' }}>
      {/* SEO */}
      <Head>
        <title>Recipe Blog | International Recipes</title>
        <meta
          name="description"
          content="Browse delicious international recipes in multiple languages."
        />
      </Head>

      <h1 style={{ fontSize: '28px', marginBottom: '20px' }}>
        {t('search_placeholder')}
      </h1>

      {/* FEATURED RECIPES */}
      <div data-testid="featured-recipes">
        {recipes.map((recipe) => (
          <div
            key={recipe.slug}
            data-testid="recipe-card"
            style={{
              border: '1px solid #ccc',
              padding: '16px',
              marginBottom: '20px',
              maxWidth: '400px',
            }}
          >
            <Image
              src={recipe.image}
              alt={recipe.title}
              width={400}
              height={250}
            />
            <h2>{recipe.title}</h2>
            <p>{recipe.category}</p>
          </div>
        ))}
      </div>

      {/* NEWSLETTER */}
      <section style={{ marginTop: '40px' }}>
        <h2>Newsletter</h2>
        <NewsletterForm />
      </section>
    </main>
  );
}

export async function getStaticProps({ locale }) {
  const recipes = await getFeaturedRecipes(locale);

  return {
    props: {
      recipes,
      ...(await serverSideTranslations(locale, ['common'])),
    },
  };
}
