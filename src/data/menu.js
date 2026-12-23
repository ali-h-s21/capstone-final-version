const item = (name, price, description, extra) => ({ name, price, description, ...extra });

export const menuSections = [
  { id: "starters", title: "Starters", items: [
    item("Greek salad", 12.99, "Crisp greens, peppers, olives, feta, and lemon vinaigrette.", { image: "/icons_assets/greek-salad.jpg", special: true }),
    item("Bruschetta", 8.99, "Grilled sourdough with tomatoes, basil, garlic, and olive oil.", { image: "/icons_assets/bruschetta.jpg", special: true }),
    item("Roasted hummus", 9.5, "Creamy chickpeas with warm spices, herbs, and toasted pita."),
  ] },
  { id: "mains", title: "Main courses", items: [
    item("Lemon herb chicken", 19.5, "Tender chicken, roasted vegetables, and fragrant couscous."),
    item("Mediterranean pasta", 17.99, "Seasonal vegetables, feta, herbs, and tomato olive sauce."),
    item("Grilled sea bass", 23, "A delicate fillet with lemon, greens, and golden potatoes."),
  ] },
  { id: "desserts", title: "Desserts", items: [
    item("Lemon dessert", 7.5, "Silky lemon custard, crisp pastry, and toasted meringue.", { image: "/icons_assets/lemon-dessert.jpg", special: true }),
    item("Baklava", 6.5, "Flaky pastry layered with nuts, honey, and a touch of citrus."),
  ] },
  { id: "drinks", title: "Drinks", items: [
    item("House lemonade", 4.5, "Fresh lemon, mint, and sparkling water served over ice."),
    item("Cucumber cooler", 5.5, "Cucumber, citrus, and herbs with a refreshing finish."),
  ] },
];

export const allDishes = menuSections.flatMap((section) => section.items);
export const formatPrice = (price) => `$${price.toFixed(2)}`;
