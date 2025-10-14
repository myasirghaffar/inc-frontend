import category1 from '../../../assests/images/category_1.png';
import category2 from '../../../assests/images/category_2.png';

export const categories = [
  { id: 1, name: "Brewing" },
  { id: 2, name: "Classic Beer Styles" },
  { id: 3, name: "Culture" },
  { id: 4, name: "Fun Books about Beer" },
  { id: 5, name: "Future" },
  { id: 6, name: "General Beer Education" },
  { id: 7, name: "History" },
  { id: 8, name: "Individual Growth" },
  { id: 9, name: "Leadership" },
  { id: 10, name: "Sales" },
  { id: 11, name: "Supply Chain Management" },
  { id: 12, name: "Tasting and Enjoying" },
  { id: 13, name: "Communications" }
];

export const books = [
  // Featured book for all categories
  {
    id: 1,
    categoryId: 1,
    title: "The cabern BEER PUB",
    subtitle: "TASTE EVERY DROP IN OUR HAPPY HOUR!",
    description: "Experience the finest selection of craft beers in a cozy atmosphere",
    image: category1,
    type: "featured"
  },
  // Grid books - alternating between category1 and category2
  {
    id: 2,
    categoryId: 1,
    image: category2,
    type: "grid"
  },
  {
    id: 3,
    categoryId: 1,
    image: category2,
    type: "grid"
  },
  {
    id: 4,
    categoryId: 1,
    image: category2,
    type: "grid"
  },
  {
    id: 5,
    categoryId: 1,
    image: category2,
    type: "grid"
  },
  {
    id: 6,
    categoryId: 1,
    image: category2,
    type: "grid"
  },
  {
    id: 7,
    categoryId: 1,
    image: category2,
    type: "grid"
  },
  {
    id: 8,
    categoryId: 1,
    image: category2,
    type: "grid"
  },
  {
    id: 9,
    categoryId: 1,
    image: category2,
    type: "grid"
  },
];
