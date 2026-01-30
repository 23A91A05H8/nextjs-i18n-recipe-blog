import { useState } from 'react';
import Image from 'next/image';
import { useTranslation } from 'next-i18next';
import { getAllRecipes } from '../../lib/cms';

export default function RecipesPage({ recipes }) {
  const { t } = useTranslation('common');

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === '' || recipe.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main style={{ padding: '40px' }}>
      <h1>Recipes</h1>

      <input
        data-testid="search-input"
        placeholder={t('search_placeholder')}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: '8px', marginRight: '10px' }}
      />

      <select
        data-testid="category-filter"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ padding: '8px' }}
      >
        <option value="">All</option>
        <option value="Spanish">Spanish</option>
        <option value="Italian">Italian</option>
      </select>

      <div style={{ marginTop: '30px' }}>
        {filteredRecipes.map((recipe) => (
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
    </main>
  );
}

export async function getStaticProps({ locale }) {
  const recipes = await getAllRecipes(locale);

  return {
    props: {
      recipes,
    },
  };
}
