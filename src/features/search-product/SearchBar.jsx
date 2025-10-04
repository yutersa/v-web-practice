import searchIcon from '@/shared/assets/search.svg';

export function SearchBar({ value, onChange, placeholder = 'Поиск...', className = '' }) {
  return (
    <div className={`box-border flex h-11 flex-grow items-center gap-2 rounded border-[3px] border-black py-2 px-3 ${className}`}>
      <img src={searchIcon} alt="Поиск" className="h-5 w-5" />
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full border-none bg-transparent font-inter text-base outline-none"
      />
    </div>
  );
}