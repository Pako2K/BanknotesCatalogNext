export type CatalogCounts = { countries?: number; currencies?: number };

type ListLoader = () => Promise<unknown[]>;

const count = (load: ListLoader) =>
  load().then(
    (list) => list.length,
    (error: unknown) => {
      console.error(error);
      return undefined;
    },
  );

/** A list that fails leaves its count undefined without affecting the other. */
export async function getCatalogCounts(
  loadCountries: ListLoader,
  loadCurrencies: ListLoader,
): Promise<CatalogCounts> {
  const [countries, currencies] = await Promise.all([
    count(loadCountries),
    count(loadCurrencies),
  ]);
  return { countries, currencies };
}