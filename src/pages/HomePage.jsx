import { useState, useMemo } from 'react';
import { productsData } from '@/entities/product/model/data';
import { Container } from '@/shared/ui/Container';
import { Header } from '@/widgets/header/Header';
import { FooterDesktop } from '@/widgets/footer-desktop/FooterDesktop';
import { MobileNav } from '@/widgets/mobile-nav/MobileNav';
import { ProductGrid } from '@/widgets/product-grid/ProductGrid';
import { SearchBar } from '@/features/search-product/SearchBar';

export function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredProducts = useMemo(() => {
    const lowerCaseSearch = searchTerm.toLowerCase().trim();
    if (!lowerCaseSearch) {
      return productsData;
    }
    const filteredHoodies = productsData.hoodies.filter((p) =>
      p.title.toLowerCase().includes(lowerCaseSearch)
    );
    const filteredShorts = productsData.shorts.filter((p) =>
      p.title.toLowerCase().includes(lowerCaseSearch)
    );
    return { hoodies: filteredHoodies, shorts: filteredShorts };
  }, [searchTerm]); 

  return (
    <div className="pb-[80px] md:pb-0">
      <Header searchTerm={searchTerm} onSearchChange={handleSearchChange} />
      <main>
        <Container>
          {/* Мобильный поиск */}
          <div className="-mx-6 mb-6 border-b-[3px] border-black py-4 px-6 md:hidden">
            <SearchBar value={searchTerm} onChange={handleSearchChange} />
          </div>

          <ProductGrid title="Худи" products={filteredProducts.hoodies} />
          <ProductGrid title="Шорты" products={filteredProducts.shorts} />
        </Container>
      </main>
      <FooterDesktop />
      <MobileNav />
    </div>
  );
}