import { Link } from "react-router";
import { ArrowRight, Dumbbell, Home as HomeIcon, Building2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { ProductCard } from "../components/ProductCard";
import { CategoryCard } from "../components/CategoryCard";
import { products, categories } from "../data/mockData";

export function Home() {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);
  const mainCategories = categories.slice(0, 8);

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative h-[500px] bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 58, 95, 0.7), rgba(30, 58, 95, 0.7)), url('https://images.unsplash.com/photo-1719669301588-233af2b130a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBoZXJvJTIwZml0bmVzcyUyMGNlbnRlcnxlbnwxfHx8fDE3NzYzNDI1NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Transform Your Fitness Journey
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Premium Equipment for Home & Commercial Gyms
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/categories">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Browse Categories
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/search">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                >
                  View All Products
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Category Chips */}
      <section className="bg-secondary py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/search?category=${encodeURIComponent(category.name)}`}
              >
                <Button
                  variant="outline"
                  className="whitespace-nowrap bg-white hover:bg-accent hover:text-accent-foreground"
                >
                  {category.name}
                </Button>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
              <p className="text-muted-foreground">
                Handpicked equipment for your fitness goals
              </p>
            </div>
            <Link to="/search">
              <Button variant="outline">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Shop by Category</h2>
            <p className="text-muted-foreground">
              Find exactly what you need for your workout
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
            {mainCategories.map((category) => (
              <CategoryCard key={category.name} {...category} />
            ))}
          </div>
          <div className="text-center">
            <Link to="/categories">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Browse All Categories
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Best Sellers</h2>
            <p className="text-muted-foreground">
              Our most popular fitness equipment
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-4">
                Equipment for Every Need
              </h2>
              <p className="text-xl mb-8 text-primary-foreground/90">
                Whether you're building a home gym or outfitting a commercial facility, we have the quality equipment you need.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <div className="bg-accent rounded-lg p-3">
                    <HomeIcon className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Home Workouts</h3>
                    <p className="text-sm text-primary-foreground/80">
                      Compact, versatile equipment for home fitness
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-accent rounded-lg p-3">
                    <Building2 className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Commercial Grade</h3>
                    <p className="text-sm text-primary-foreground/80">
                      Professional equipment built to last
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src={products[0].image}
                alt="Gym equipment"
                className="rounded-lg shadow-lg aspect-square object-cover"
              />
              <img
                src={products[3].image}
                alt="Gym equipment"
                className="rounded-lg shadow-lg aspect-square object-cover"
              />
              <img
                src={products[5].image}
                alt="Gym equipment"
                className="rounded-lg shadow-lg aspect-square object-cover"
              />
              <img
                src={products[7].image}
                alt="Gym equipment"
                className="rounded-lg shadow-lg aspect-square object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
