import Link from "next/link";
import { defaultLocale, localizedPath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

// A not-found page cannot read route params, so it falls back to Bangla,
// the default locale. Links still let the visitor switch language.
export default function NotFound() {
  const dict = getDictionary(defaultLocale);
  return (
    <>
      <h1>{dict.notFound.heading}</h1>
      <p>{dict.notFound.body}</p>
      <p>
        <Link href={localizedPath(defaultLocale)}>{dict.notFound.backHome}</Link>
      </p>
    </>
  );
}
