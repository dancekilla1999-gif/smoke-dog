import { site } from "./data";

/**
 * Архив юридических документов: реквизиты прежнего оператора и дата прежней
 * редакции (2 сентября 2026 г.), зафиксированные по состоянию main c1f07ee.
 * Значения заданы явно, чтобы архивные страницы не менялись вместе с текущими
 * реквизитами сайта.
 */

export const ARCHIVE_REVISION = "2 сентября 2026 г.";

export const archiveOperator = {
  legalName: "ИП Соломахин Андрей Михайлович",
  inn: "610104705022",
  address: "115191, Москва, Холодильный пер., 3, стр. 2",
  email: site.email,
  phone: site.phone,
  siteUrl: site.url,
  brand: site.name,
};

export const PRIVACY_ARCHIVE_HREF = "/privacy/archive/2026-09-02";
export const CONSENT_ARCHIVE_HREF = "/consent/archive/2026-09-02";
export const MARKETING_CONSENT_ARCHIVE_HREF = "/marketing-consent/archive/2026-09-02";
