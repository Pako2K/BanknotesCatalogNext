"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { COUNTRIES_FILTER_COOKIE } from "@/lib/countries/filters";

const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export function FilterCookieSync({
  restoredQueryString,
}: {
  restoredQueryString?: string;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const hasRestored = useRef(false);

  useEffect(() => {
    if (pathname !== "/browse/countries") return;

    const currentQuery = searchParams.toString();

    // 1. If the server restored filters from a cookie on a bare URL,
    // update the URL to match so links/refreshes stay in sync.
    if (!hasRestored.current && !currentQuery && restoredQueryString) {
      hasRestored.current = true;
      router.replace(`${pathname}?${restoredQueryString}`, { scroll: false });
      return;
    }

    // 2. Explicit reset clears the cookie and cleans up ?reset=1 from the URL
    if (searchParams.get("reset") === "1") {
      document.cookie = `${COUNTRIES_FILTER_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
      router.replace(pathname, { scroll: false });
      return;
    }

    // 3. Save active query string to cookie
    if (currentQuery.length > 0) {
      document.cookie = `${COUNTRIES_FILTER_COOKIE}=${encodeURIComponent(
        currentQuery
      )}; path=/; max-age=${MAX_AGE}; SameSite=Lax`;
    }
  }, [pathname, searchParams, restoredQueryString, router]);

  return null;
}
