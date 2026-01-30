const recipesData = [
  {
    slug: 'classic-paella',
    category: 'Spanish',
    image: '/paella.jpg',
    titles: {
      en: 'Classic Paella',
      es: 'Paella Clásica',
      fr: 'Paella Classique',
    },
  },
  {
    slug: 'italian-pasta',
    category: 'Italian',
    image: '/paella.jpg',
    titles: {
      en: 'Italian Pasta',
      es: 'Pasta Italiana',
      fr: 'Pâtes Italiennes',
    },
  },
];

export async function getAllRecipes(locale = 'en') {
  return recipesData.map((r) => ({
    slug: r.slug,
    title: r.titles[locale],
    category: r.category,
    image: r.image,
  }));
}

export async function getAllRecipeSlugs() {
  return recipesData.map((r) => r.slug);
}

export async function getRecipeBySlug(slug, locale = 'en') {
  const recipe = recipesData.find((r) => r.slug === slug);

  return {
    slug,
    title: recipe.titles[locale],
    image: recipe.image,
    ingredients:
      locale === 'es'
        ? ['Arroz', 'Especias']
        : locale === 'fr'
        ? ['Riz', 'Épices']
        : ['Rice', 'Spices'],
    instructions:
      locale === 'es'
        ? 'Cocine lentamente.'
        : locale === 'fr'
        ? 'Cuire lentement.'
        : 'Cook slowly.',
  };
}
export async function getFeaturedRecipes(locale = 'en') {
  const allRecipes = await getAllRecipes(locale);

  // For now, treat first recipe as featured
  return allRecipes.slice(0, 1);
}
