import saleIcon from '@/shared/assets/sale.svg';

export function ProductCard({ product, favoriteAction, cartAction }) {
  return (
    <article className="flex flex-col">
      <div className="relative h-[218px] overflow-hidden rounded-[3px] border-[3px] border-black bg-[#EBEBEB] mb-2.5">
        <img src="" alt={product.title} className="h-full w-full object-cover" />
        {}
        <div className="absolute top-0.5 right-0.5">{favoriteAction}</div>
      </div>

      <div className="flex flex-col items-start">
        <p className="flex items-center text-base font-medium tracking-[0.5px] mb-[9px]">
          {product.oldPrice && (
            <img src={saleIcon} alt="Скидка" className="mr-[3px] h-4 w-4 align-middle" />
          )}
          {` ${product.price} `}
          {product.oldPrice && (
            <s className="ml-2 font-normal text-[#888]">{product.oldPrice}</s>
          )}
        </p>
        <h3 className="m-0 text-sm font-medium">{product.title}</h3>
        {}
        <div className="mt-2.5 w-full">{cartAction}</div>
      </div>
    </article>
  );
}