import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="page-container flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-display text-8xl leading-none text-accent/40 md:text-9xl">404</p>
      <h1 className="section-title mt-6">Страница не найдена</h1>
      <p className="mt-3 max-w-md text-muted">
        Такой страницы нет или ссылка устарела. Вернитесь на главную или откройте каталог.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link to="/" className="btn-primary px-8 py-3">
          На главную
        </Link>
        <Link to="/catalog" className="btn-outline px-8 py-3">
          Каталог
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
