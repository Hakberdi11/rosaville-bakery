import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'cakes', 'pastries', 'cookies', 'cheesecakes', 'coffee'];

  const menuItems = [
    // Cakes
    { id: 1, name: 'Chocolate Decadence', category: 'cakes', description: 'Rich dark chocolate cake with silky ganache', price: 4.50 },
    { id: 2, name: 'Vanilla Dream', category: 'cakes', description: 'Classic vanilla cake with buttercream frosting', price: 3.99 },
    { id: 3, name: 'Strawberry Bliss', category: 'cakes', description: 'Fresh strawberry cake with whipped cream', price: 4.99 },
    { id: 4, name: 'Lemon Sunshine', category: 'cakes', description: 'Bright lemon cake with tangy glaze', price: 4.25 },
    // Pastries
    { id: 5, name: 'Croissant', category: 'pastries', description: 'Buttery, flaky French croissant', price: 3.50 },
    { id: 6, name: 'Danish Pastry', category: 'pastries', description: 'Sweet danish with fruit filling', price: 3.75 },
    { id: 7, name: 'Éclair', category: 'pastries', description: 'Chocolate-topped choux pastry with cream', price: 3.99 },
    // Cookies
    { id: 8, name: 'Chocolate Chip', category: 'cookies', description: 'Classic cookies with premium chocolate chips', price: 2.50 },
    { id: 9, name: 'Macaron', category: 'cookies', description: 'Delicate French almond cookies', price: 2.99 },
    { id: 10, name: 'Sugar Cookie', category: 'cookies', description: 'Soft, buttery sugar cookies', price: 2.25 },
    // Cheesecakes
    { id: 11, name: 'Classic Cheesecake', category: 'cheesecakes', description: 'Creamy New York style cheesecake', price: 5.99 },
    { id: 12, name: 'Berry Cheesecake', category: 'cheesecakes', description: 'Cheesecake with fresh berry topping', price: 6.49 },
    // Coffee
    { id: 13, name: 'Espresso', category: 'coffee', description: 'Rich, bold espresso shot', price: 2.75 },
    { id: 14, name: 'Cappuccino', category: 'coffee', description: 'Smooth espresso with steamed milk', price: 3.50 },
    { id: 15, name: 'Latte', category: 'coffee', description: 'Creamy espresso and milk blend', price: 3.75 },
  ];

  const filteredItems = selectedCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div className="w-full">
      {/* Header */}
      <section className="py-16 bg-[#E8F3ED]">
        <div className="container text-center fade-in">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#5F3F1B] mb-4">
            Our Menu
          </h1>
          <p className="font-sans text-sm sm:text-base md:text-lg text-[#5F3F1B] max-w-2xl mx-auto px-4">
            Discover our carefully curated selection of handcrafted desserts and premium coffee.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-white border-b border-[#D4E8E0]">
        <div className="container">
          <div className="flex flex-wrap gap-2 sm:gap-3 justify-center px-2">
            {categories.map((cat) => (
              <Button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`font-sans font-semibold capitalize transition-all text-xs sm:text-sm rounded-full px-4 py-2 ${
                  selectedCategory === cat
                    ? 'bg-[#C8D9D3] text-white shadow-md hover:bg-[#B0C4BD]'
                    : 'bg-white border-2 border-[#D4E8E0] text-[#5F3F1B] hover:border-[#C8D9D3] hover:bg-[#E8F3ED]'
                }`}
              >
                {cat === 'all' ? 'All Items' : cat}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items Grid */}
      <section className="py-20 bg-[#E8F3ED]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 px-2 md:px-0">
            {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                className="fade-in-up p-4 sm:p-6 rounded-xl border border-[#D4E8E0] bg-white hover:border-[#C8D9D3] hover:shadow-lg transition-all hover-lift"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#5F3F1B] flex-1">
                    {item.name}
                  </h3>
                  <span className="font-serif text-base sm:text-lg font-bold text-[#706C3E] ml-2 whitespace-nowrap text-sm">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
                <p className="font-sans text-sm sm:text-base text-[#5F3F1B] mb-4">
                  {item.description}
                </p>
                <Button
                  className="w-full bg-[#D4E8E0] text-[#5F3F1B] hover:bg-[#F5D5E0] border-0 font-sans font-semibold transition-all text-sm sm:text-base py-2 sm:py-3"
                >
                  Add to Order
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
