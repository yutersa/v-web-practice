import { Container } from '@/shared/ui/Container';

export function FooterDesktop() {
  return (
    <footer className="hidden border-t-[3px] border-black py-6 md:block mt-[230px]">
      <Container className="flex items-center gap-6">
        <p className="m-0 text-xs text-black">© 2025 Магазин</p>
        <a href="#" className="m-0 text-xs text-black no-underline">
          Политика и безопасность
        </a>
        <a href="#" className="m-0 text-xs text-black no-underline">
          Cookie
        </a>
      </Container>
    </footer >
  );
}