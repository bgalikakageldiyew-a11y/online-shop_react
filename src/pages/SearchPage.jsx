import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { mockProducts } from "../data/products";

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const [localQuery, setLocalQuery] = useState(q);

  useEffect(() => {
    setLocalQuery(q);
  }, [q]);

  const results =
    q.trim().length === 0
      ? []
      : mockProducts.filter(
          (p) =>
            p.name.toLowerCase().includes(q.toLowerCase()) ||
            p.material?.toLowerCase().includes(q.toLowerCase()) ||
            String(p.slug || "").toLowerCase().includes(q.toLowerCase())
        );

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = localQuery.trim();
    if (trimmed) setSearchParams({ q: trimmed });
  };

  return (
    <div className="page-container py-10 md:py-14">
      <h1 className="section-title mb-2">Поиск</h1>
      <p className="mb-8 text-muted">Найдите товар по названию или материалу</p>

      <form onSubmit={handleSubmit} className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="Например, пиджак шерсть"
            className="input-field pl-12"
            aria-label="Запрос поиска"
          />
        </div>
        <button type="submit" className="btn-primary shrink-0 px-8 py-3">
          Искать
        </button>
      </form>

      {q.trim().length === 0 && (
        <p className="rounded-sm border border-dashed border-border bg-surface/50 px-6 py-12 text-center text-muted">
          Введите запрос и нажмите «Искать».
        </p>
      )}

      {q.trim().length > 0 && (
        <>
          <p className="mb-6 text-sm text-muted">
            По запросу «<span className="text-primary">{q}</span>» найдено:{" "}
            <span className="font-medium text-primary">{results.length}</span>
          </p>
          {results.length === 0 ? (
            <div className="card-surface px-6 py-14 text-center">
              <p className="text-lg text-primary">Ничего не найдено</p>
              <p className="mt-2 text-sm text-muted">Попробуйте другие слова или перейдите в каталог.</p>
              <Link to="/catalog" className="btn-primary mt-8 inline-flex px-8 py-3">
                В каталог
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {results.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/product/${p.id}`}
                    className="card-surface flex gap-4 p-4 transition-colors hover:border-accent/60"
                  >
                    <img src={p.images[0]} alt="" className="h-24 w-20 shrink-0 object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-primary">{p.name}</p>
                      <p className="mt-1 text-sm text-muted">{p.material}</p>
                      <p className="mt-2 font-nav text-accent">{p.price} ₽</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}

export default SearchPage;
