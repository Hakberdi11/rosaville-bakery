export default function Gallery() {
  const galleryItems = [
    { id: 1, image: '/manus-storage/mbFWdQNU9WU7_0fbd7168.jpg', title: 'Elegant Pastry Display' },
    { id: 2, image: '/manus-storage/UV4IGyGKlUDM_8d6acbd2.jpg', title: 'Bakery Interior' },
    { id: 3, image: '/manus-storage/uuLxcMsSl445_f767b616.jpeg', title: 'Artisan Pastries' },
    { id: 4, image: '/manus-storage/mbFWdQNU9WU7_0fbd7168.jpg', title: 'Premium Desserts' },
    { id: 5, image: '/manus-storage/UV4IGyGKlUDM_8d6acbd2.jpg', title: 'Handcrafted Cakes' },
    { id: 6, image: '/manus-storage/uuLxcMsSl445_f767b616.jpeg', title: 'Gourmet Collection' },
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <section className="py-16 bg-background">
        <div className="container text-center fade-in">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
            Gallery
          </h1>
          <p className="font-sans text-lg text-foreground/70 max-w-2xl mx-auto">
            A visual journey through our handcrafted creations and cozy café moments.
          </p>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="py-20 bg-foreground/5">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
            {galleryItems.map((item, idx) => (
              <div
                key={item.id}
                className={`fade-in-up group relative overflow-hidden rounded-xl hover-lift ${
                  idx % 5 === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
                }`}
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="relative w-full h-64 md:h-80 overflow-hidden bg-muted">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <h3 className="font-serif text-xl font-semibold text-background">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background text-center fade-in">
        <div className="container max-w-2xl">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
            Want to see more?
          </h2>
          <p className="font-sans text-lg text-foreground/70 mb-8">
            Follow us on Instagram for daily updates of our latest creations.
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-accent text-accent-foreground font-sans font-semibold rounded-lg hover:bg-accent/90 transition-colors hover-lift"
          >
            Follow on Instagram
          </a>
        </div>
      </section>
    </div>
  );
}
