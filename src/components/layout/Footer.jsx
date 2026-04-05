// src/components/layout/Footer.jsx
// Подвал сайта — соответствует описанию на странице 11 PDF

import { Link } from "react-router-dom";
// import { Instagram, Send, Facebook } from "lucide-react";

function Footer() {
  return (
      <footer className="bg-surface border-t border-border py-12 mt-auto">
          <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-y-10">
              
              {/* ЛОГО + ОПИСАНИЕ */}
              <div>
                  <Link to="/" className="flex items-center gap-2 text-2xl font-display mb-4">
                      <span className="text-accent">LUXE</span>
                      <span className="text-primary">MAN</span>
                  </Link>
                  <p className="text-muted text-sm max-w-xs">
                      Премиальная мужская одежда. Классика, которая не выходит из моды.
                  </p>
              </div>

              {/* ПОКУПАТЕЛЮ */}
              <div>
                  <h4 className="font-medium mb-4 text-sm uppercase tracking-widest">Покупателю</h4>
                  <ul className="space-y-3 text-sm text-muted">
                      <li><Link to="/catalog" className="hover:text-accent">Доставка</Link></li>
                      <li><Link to="/catalog" className="hover:text-accent">Оплата</Link></li>
                      <li><Link to="/catalog" className="hover:text-accent">Возврат</Link></li>
                      <li><Link to="/catalog" className="hover:text-accent">Размеры</Link></li>
                  </ul>
              </div>

              {/* КОМПАНИЯ */}
              <div>
                  <h4 className="font-medium mb-4 text-sm uppercase tracking-widest">Компания</h4>
                  <ul className="space-y-3 text-sm text-muted">
                      <li><Link to="/" className="hover:text-accent">О нас</Link></li>
                      <li><Link to="/" className="hover:text-accent">Вакансии</Link></li>
                      <li><Link to="/" className="hover:text-accent">Пресса</Link></li>
                  </ul>
              </div>

              {/* СОЦСЕТИ + ПОДПИСКА */}
              <div>
                  <h4 className="font-medium mb-4 text-sm uppercase tracking-widest">Мы в соцсетях</h4>
                  {/* <div className="flex gap-4 mb-8">
                      <a href="#" className="text-muted hover:text-accent"><Instagram size={22} /></a>
                      <a href="#" className="text-muted hover:text-accent"><Send size={22} /></a>
                      <a href="#" className="text-muted hover:text-accent"><Facebook size={22} /></a>
                  </div> */}

                  {/* Форма подписки */}
                  <div className="text-sm">
                      <p className="mb-2">Подпишись и получи -10% на первый заказ</p>
                      <div className="flex">
                          <input
                              type="email"
                              placeholder="Ваш email"
                              className="input-field flex-1 min-w-0 rounded-none border-r-0"
                          />
                          <button type="button" className="btn-primary shrink-0 px-5 text-sm rounded-none" aria-label="Подписаться">
                            →
                          </button>
                      </div>
                  </div>
              </div>
          </div>

          {/* КОПИРАЙТ */}
          <div className="text-center text-xs text-muted mt-12 border-t border-border pt-6">
              © 2026 LUXE MAN. Все права защищены.
          </div>
      </footer>
  );
}

export default Footer;