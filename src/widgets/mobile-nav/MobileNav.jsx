import homeIcon from '@/shared/assets/home.svg';
import likedIcon from '@/shared/assets/liked.svg';
import cartIcon from '@/shared/assets/cart.svg';

export function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 z-10 flex w-full items-center justify-around border-t-2 border-black bg-white py-2 md:hidden">
      <a href="#" className="flex flex-col items-center gap-1 text-sm text-black no-underline">
        <img src={homeIcon} alt="" className="h-7 w-7" />
        <span>Главная</span>
      </a>
      <a href="#" className="flex flex-col items-center gap-1 text-sm text-black no-underline">
        <img src={likedIcon} alt="" className="h-7 w-7" />
        <span>Избранное</span>
      </a>
      <a href="#" className="flex flex-col items-center gap-1 text-sm text-black no-underline">
        <img src={cartIcon} alt="" className="h-7 w-7" />
        <span>Корзина</span>
      </a>
    </nav>
  );
}