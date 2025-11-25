import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CategoryTabs from './components/CategoryTabs';
import ProductGrid from './components/ProductGrid';
import { products } from './data/products';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  return (
    <div className="min-h-screen bg-light">
      <Header />
      <HeroSection searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <CategoryTabs activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      <ProductGrid products={filteredProducts} />
    </div>
  );
}

export default App;