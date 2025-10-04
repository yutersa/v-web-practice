import { Container } from '@/shared/ui/Container';
import { SearchBar } from '@/features/search-product/SearchBar';
import homeIcon from '@/shared/assets/home.svg';
import likedIcon from '@/shared/assets/liked.svg';
import cartIcon from '@/shared/assets/cart.svg';

export function Header({ searchTerm, onSearchChange }) {
  return (
    <header className="hidden min-h-[65px] items-center border-b-[3px] border-black py-2.5 px-6 md:flex">
      <Container className="flex w-full items-center justify-between">
        <a href="#" className="flex w-16 justify-start">
          <img src={homeIcon} alt="Главная" className="h-[25px] w-[25px]" />
        </a>
        <SearchBar
          value={searchTerm}
          onChange={onSearchChange}
          className="mx-5 max-w-[350px]"
        />
        <div className="flex items-center gap-3.5">
          <a href="#">
            <img src={likedIcon} alt="Избранное" className="h-[25px] w-[25px]" />
          </a>
          <a href="#">
            <img src={cartIcon} alt="Корзина" className="h-[25px] w-[25px]" />
          </a>
        </div>
      </Container>
    </header>
  );
}