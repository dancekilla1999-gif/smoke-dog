import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/data";
import {
  LegalList,
  LegalPage,
  LegalSection,
  operator,
} from "@/components/shared/LegalDocument";
import { PREVIOUS_OPERATOR } from "@/lib/legal";
import { MARKETING_CONSENT_ARCHIVE_HREF } from "@/lib/legalArchive";

export const metadata: Metadata = {
  title: "Согласие на рекламную рассылку",
  description: `Условия получения новостей, приглашений на мероприятия и специальных предложений ${site.name}.`,
  alternates: { canonical: "/marketing-consent" },
};

export default function MarketingConsentPage() {
  return (
    <LegalPage
      current="/marketing-consent"
      title="Согласие на рекламную рассылку"
      subtitle="Необязательное согласие получать новости, приглашения и предложения заведения. Даётся отдельной галочкой и отзывается одним сообщением."
    >
      <LegalSection title="1. Предмет согласия">
        <p>
          Я, отмечая в форме на сайте {operator.siteUrl} поле «Хочу получать новости и
          предложения», даю {operator.legalName} (ИНН {operator.inn}; далее — «Оператор»)
          согласие на получение рекламы и информационных сообщений по сетям электросвязи
          в соответствии с ч. 1 ст. 18 Федерального закона от 13.03.2006 № 38-ФЗ «О рекламе»
          и ст. 44.1 Федерального закона от 07.07.2003 № 126-ФЗ «О связи».
        </p>
      </LegalSection>

      <LegalSection title="2. Что и как я буду получать">
        <p>2.1. Содержание сообщений:</p>
        <LegalList
          items={[
            "анонсы мероприятий, концертов и вечеринок " + operator.brand + ";",
            "новости меню, бара и сезонные предложения;",
            "специальные предложения, акции и приглашения для гостей;",
            "поздравления и персональные предложения ко дню рождения — если я сообщил дату.",
          ]}
        />
        <p>2.2. Каналы: SMS, мессенджеры (Telegram, WhatsApp), электронная почта, телефонные звонки — по контактам, которые я указал в форме.</p>
        <p>2.3. Периодичность — не чаще нескольких раз в месяц. Сообщения могут содержать рекламу только Оператора и его партнёров по совместным мероприятиям; передача моих контактов третьим лицам для их собственных рассылок не допускается.</p>
      </LegalSection>

      <LegalSection title="3. Персональные данные">
        <p>
          3.1. Для рассылки обрабатываются имя, номер телефона и адрес электронной почты.
          Обработка ведётся на условиях{" "}
          <Link href="/privacy" className="underline decoration-white/30 underline-offset-4 hover:text-gold">
            Политики обработки персональных данных
          </Link>{" "}
          и{" "}
          <Link href="/consent" className="underline decoration-white/30 underline-offset-4 hover:text-gold">
            Согласия на обработку персональных данных
          </Link>
          .
        </p>
        <p>
          3.2. Согласие на рассылку является добровольным и не влияет на возможность
          забронировать столик, оформить заявку на банкет или оставить отзыв. Форма
          отправляется и без этой отметки.
        </p>
      </LegalSection>

      <LegalSection title="4. Срок действия и отказ от рассылки">
        <p>4.1. Согласие действует до его отзыва.</p>
        <p>4.2. Отказаться от рассылки можно в любой момент любым из способов:</p>
        <LegalList
          items={[
            "ответить «Стоп» на любое сообщение рассылки;",
            "написать на " + operator.email + " с темой «Отписка»;",
            "сообщить об отказе по телефону " + operator.phone + ".",
          ]}
        />
        <p>4.3. Оператор прекращает рассылку не позднее 3 рабочих дней с момента получения отказа.</p>
        <p>
          Предыдущая редакция согласия на рекламную рассылку (редакция от 2 сентября 2026 г.,
          оператор — {PREVIOUS_OPERATOR}) сохранена в архиве:{" "}
          <Link
            href={MARKETING_CONSENT_ARCHIVE_HREF}
            className="underline decoration-white/30 underline-offset-4 hover:text-gold"
          >
            предыдущая редакция
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
