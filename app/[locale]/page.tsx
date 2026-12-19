import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  formatCompact,
  formatDate,
  formatDateTime,
  formatNumber,
  formatPercent,
  formatPoisha,
} from "@/lib/i18n/format";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const dict = getDictionary(raw);
  return pageMetadata(raw, "/", {
    title: dict.home.title,
    description: dict.home.description,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const dict = getDictionary(locale);
  // Fixed sample instant so the demo output is stable and testable.
  const sample = new Date("2026-12-19T12:00:00.000Z");
  const examples: Array<[string, string]> = [
    [dict.formatLabels.number, formatNumber(locale, 1234567.89)],
    [dict.formatLabels.currency, formatPoisha(locale, 125050)],
    [dict.formatLabels.date, formatDate(locale, sample)],
    [dict.formatLabels.dateTime, formatDateTime(locale, sample)],
    [dict.formatLabels.percent, formatPercent(locale, 0.457)],
    [dict.formatLabels.compact, formatCompact(locale, 1234567)],
  ];
  return (
    <>
      <h1>{dict.home.heading}</h1>
      <p className="lead">{dict.home.intro}</p>
      <section aria-labelledby="examples-heading">
        <h2 id="examples-heading">{dict.home.examplesHeading}</h2>
        <p>{dict.home.examplesNote}</p>
        <table className="examples">
          <tbody>
            {examples.map(([label, value]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section aria-labelledby="features-heading">
        <h2 id="features-heading">{dict.home.featuresHeading}</h2>
        <ul>
          {dict.home.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
