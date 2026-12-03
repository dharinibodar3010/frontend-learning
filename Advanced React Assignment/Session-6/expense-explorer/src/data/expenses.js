
const categories = ["Food", "Travel", "Rent", "Bills", "Shopping"];

const expenses = Array.from({ length: 5000 }, (_, index) => ({
  id: index + 1,
  category: categories[Math.floor(Math.random() * categories.length)],
  amount: Math.floor(Math.random() * 4991) + 10,
  month: Math.floor(Math.random() * 12) + 1
}));

export default expenses;
