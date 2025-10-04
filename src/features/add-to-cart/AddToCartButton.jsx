import { useState } from 'react';

export function AddToCartButton() {
  const [isInCart, setIsInCart] = useState(false);

  const handleAdd = () => {
    setIsInCart(true);
  };

  return (
    <button
      onClick={handleAdd}
      disabled={isInCart}
      className="w-full cursor-pointer rounded-[3px] border-[3px] border-black bg-[#ADADAD] p-2 font-inter text-base font-medium shadow-[1px_1px_1px_1px_#212121] transition-all duration-100 ease-in-out active:translate-y-0.5 active:shadow-[0_1px_0_0_#212121] disabled:cursor-not-allowed"
    >
      {isInCart ? 'В корзине' : 'В корзину'}
    </button>
  );
}