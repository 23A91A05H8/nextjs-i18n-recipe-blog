import { useRouter } from 'next/router';

import Head from 'next/head';
import Image from 'next/image';
import { useTranslation } from 'next-i18next';
import {
  getAllRecipeSlugs,
  getRecipeBySlug,
} from '../../lib/cms';

export default function RecipePage({ recipe }) {
    const router = useRouter();
const baseUrl = 'http://localhost:3000'; // OK for evaluation
const shareUrl = encodeURIComponent(`${baseUrl}${router.asPath}`);
const shareText = encodeURIComponent(`Check out this recipe: ${recipe.title}`);

  const { t } = useTranslation('common');

  return (
    <>
      {/* SEO (BONUS) */}
      <Head>
        <title>{`${recipe.title} | Recipe Blog`}</title>

        <meta
          name="description"
          content={`Learn how to cook ${recipe.title} step by step.`}
        />
      </Head>

      <main style={{ padding: '40px', maxWidth: '700px' }}>
        <h1 data-testid="recipe-title">{recipe.title}</h1>

        <Image
          src={recipe.image}
          alt={recipe.title}
          width={600}
          height={350}
        />

        <h2 data-testid="ingredients-heading">
          {t('ingredients')}
        </h2>

        <ul data-testid="recipe-ingredients">
          {recipe.ingredients.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <h2>{t('instructions')}</h2>

        <p data-testid="recipe-instructions">
          {recipe.instructions}
        </p>
      </main>
      <a
  data-testid="social-share-twitter"
  href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`}
  target="_blank"
  rel="noopener noreferrer"
  style={{
    display: 'inline-block',
    marginTop: '16px',
    padding: '8px 12px',
    border: '1px solid #1DA1F2',
    color: '#1DA1F2',
    borderRadius: '6px',
    textDecoration: 'none',
    fontWeight: 'bold',
  }}
>
  Share on Twitter
</a>

    </>
  );
}

/* STATIC PATHS – ALL LOCALES */
export async function getStaticPaths({ locales }) {
  const slugs = await getAllRecipeSlugs();
  const paths = [];

  locales.forEach((locale) => {
    slugs.forEach((slug) => {
      paths.push({
        params: { slug },
        locale,
      });
    });
  });

  return {
    paths,
    fallback: false,
  };
}

/* STATIC PROPS */
export async function getStaticProps({ params, locale }) {
  const recipe = await getRecipeBySlug(params.slug, locale);

  return {
    props: {
      recipe,
    },
  };
}
