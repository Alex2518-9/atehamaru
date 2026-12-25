import questionData from "@/data/questions.json";

export const questionDeck = questionData.categories.flatMap((category) =>
  category.cards.map(([en, ja]) => ({
    categoryId: category.id,
    category: category.label,
    en,
    ja,
  })),
);

export type GameCard = (typeof questionDeck)[number];

/** Returns a shuffled order of all cards in the deck. */
export function shuffleDeckOrder() {
  const order = questionDeck.map((_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
  }
  return order;
}

/** Selects an unused card from a random different category when possible. */
export function chooseNextCardOrder(
  cardOrder: number[],
  nextIndex: number,
  currentCategoryId: string,
) {
  const cardsByCategory = new Map<string, number[]>();
  for (let index = nextIndex; index < cardOrder.length; index += 1) {
    const categoryId = questionDeck[cardOrder[index]].categoryId;
    if (categoryId === currentCategoryId) continue;
    const categoryCards = cardsByCategory.get(categoryId) ?? [];
    categoryCards.push(index);
    cardsByCategory.set(categoryId, categoryCards);
  }

  if (cardsByCategory.size === 0) return cardOrder;

  const availableCategories = [...cardsByCategory.values()];
  const categoryCards =
    availableCategories[Math.floor(Math.random() * availableCategories.length)];
  const selectedIndex = categoryCards[Math.floor(Math.random() * categoryCards.length)];
  const nextCardOrder = [...cardOrder];
  [nextCardOrder[nextIndex], nextCardOrder[selectedIndex]] = [
    nextCardOrder[selectedIndex],
    nextCardOrder[nextIndex],
  ];
  return nextCardOrder;
}
