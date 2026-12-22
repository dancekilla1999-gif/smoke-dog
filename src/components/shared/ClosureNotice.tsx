"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * Плашка «закрыто на спецобслуживание» под шапкой на всех страницах.
 *
 * Показывается только в браузере: страницы собираются заранее, и решать,
 * пора ли её прятать, можно лишь по часам гостя. Время — московское:
 * плашка исчезает сама в полночь после дня закрытия.
 * Закрытую крестиком плашку не показываем до конца визита.
 */

const HIDE_AT = Date.parse("2026-12-26T00:00:00+03:00");
const STORAGE_KEY = "closure-notice-dismissed:2026-12-25";
const SILENT_PATHS = ["/admin", "/review"];

export function ClosureNotice() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const silent = SILENT_PATHS.some((path) => pathname?.startsWith(path));

  useEffect(() => {
    if (silent || Date.now() >= HIDE_AT) return;
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      // sessionStorage недоступен — просто показываем
    }
    setVisible(true);

    // Вкладка может остаться открытой за полночь — прячем плашку по таймеру.
    // Задержку ограничиваем: больше 2^31−1 мс setTimeout срабатывает сразу.
    const delay = Math.min(HIDE_AT - Date.now(), 2_147_483_647);
    const timer = setTimeout(() => setVisible(false), delay);
    return () => clearTimeout(timer);
  }, [silent]);

  // Шапка фиксированная, плашка тоже: чтобы плашка не закрывала верх
  // страницы, сдвигаем всё содержимое вниз на её высоту.
  useEffect(() => {
    const el = ref.current;
    if (!visible || !el) return;
    const body = document.body;
    const apply = () => {
      body.style.paddingTop = el.offsetHeight + "px";
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => {
      observer.disconnect();
      body.style.paddingTop = "";
    };
  }, [visible]);

  if (!visible) return null;

  const close = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
  };

  return (
    <div
      ref={ref}
      role="status"
      className="fixed inset-x-0 top-16 z-[58] border-y border-gold/40 bg-noir/95 backdrop-blur-md sm:top-20 lg:top-[5.5rem]"
    >
      <div className="container-wide flex items-center gap-4 py-2.5 sm:py-3">
        <p className="flex-1 text-pretty text-[13px] leading-snug text-bone sm:text-sm">
          <span className="font-medium uppercase tracking-wide2 text-gold">
            24 и 25 декабря SMOKE DOG закрыт
          </span>{" "}
          <span className="text-ash">
            на спецобслуживание. Ждём вас 26 декабря:{" "}
            <Link
              href="/contacts#reserve"
              className="text-gold underline-offset-4 hover:underline"
            >
              забронировать стол
            </Link>
          </span>
        </p>
        <button
          type="button"
          onClick={close}
          aria-label="Скрыть объявление"
          className="shrink-0 p-1 text-ash transition-colors hover:text-bone"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
