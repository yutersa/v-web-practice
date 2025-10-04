import { useState } from 'react';
import unlikedIcon from '@/shared/assets/unliked.svg';
import likedIcon from '@/shared/assets/liked.svg';

export function ToggleFavoriteButton() {
  const [isLiked, setIsLiked] = useState(false);

  const handleToggle = () => {
    setIsLiked((prev) => !prev);
  };

  return (
    <button onClick={handleToggle} className="cursor-pointer border-none bg-none p-[3px]">
      <img src={isLiked ? likedIcon : unlikedIcon} alt="Добавить в избранное" className="h-[21px] w-[21px]" />
    </button>
  );
}