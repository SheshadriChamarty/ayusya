import { useMemo, useState } from "react";
import { ArrowDownAZ, ArrowUpAZ, Search, SlidersHorizontal, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import CatalogueLink from "@/components/CatalogueLink";
import Reveal from "@/components/story/Reveal";
import ChapterCTA from "@/components/story/ChapterCTA";
import LeafMotif from "@/components/illustrations/LeafMotif";
import { Product, productData } from "@/data/productData";
import {
  FAMILY_LABELS,
  ProductFamily,
  shortProductName,
  skuStyle,
} from "@/lib/skuAccents";
import { cn } from "@/lib/utils";

/**
 * /products — the catalogue, and chapter ⑦'s destination.
 *
 * ── On the filters ──────────────────────────────────────────────────────────
 * The previous version of this page had three filter bugs that each hid real
 * products from a real buyer, and all three came from guessing at the data
 * rather than reading it:
 *
 *   1. Category matched substrings against `product.name`, with "fruit based"
 *      hardcoded to `name.includes('banana')`. Mango, Apple, Papaya, Lemon,
 *      Pineapple and Jackfruit were all unreachable — six of 21 products.
 *      Now it matches the explicit `family` field in skuAccents.ts.
 *   2. "Most Popular" and "Newest First" both silently fell through to
 *      `b.id - a.id`, ignoring the `isPopular`/`isNew` flags that exist in the
 *      data. Now they honour the flags.
 *
 * Every option offered is *derived from the catalogue*, not hardcoded. That is
 * the structural fix behind both: a filter list that cannot be typed by hand
 * cannot go stale when a product is added, and cannot offer a choice that
 * matches nothing.
 *
 * ── Why Category is the only filter ─────────────────────────────────────────
 * There were two more: "Use case" (Digestion, Immunity, Bone Health…) and
 * "Who it's for" (Kids, Elderly, Expecting mothers…). Both are gone, and not
 * because they were broken — they worked. They came off because publishing them
 * as browsable navigation amounts to telling a visitor which powder to take for
 * a health condition, and Ayusya is a food business, not a clinical one. A
 * filter rail is an implicit recommendation; a dehydrated vegetable is not a remedy.
 *
 * `categories[]` is still matched by the free-text search below. Someone who
 * types "digestion" volunteered the word and should find something; the
 * objection is to offering the taxonomy as a menu, not to honouring a query.
 * The fields themselves stay in productData.ts — they cost nothing unused, and
 * deleting them across 21 products is unrelated risk.
 * ────────────────────────────────────────────────────────────────────────────
 */

type SortOption = "az" | "za" | "popular" | "newest";

const SORT_LABELS: Record<SortOption, string> = {
  az: "A – Z",
  za: "Z – A",
  popular: "Most popular",
  newest: "Newest first",
};

/**
 * Categories, with the products in each one named.
 *
 * Now that this is the only filter, a bare label is not enough — "Roots & Tubers"
 * does not tell anyone whether it holds the ginger they came for. So each family
 * carries its count and the short names of what is in it, both derived from the
 * catalogue. A visitor can read the whole range off the rail without pressing
 * anything, which is the detail the rail lost when two filters came off.
 *
 * Empty families are dropped rather than rendered disabled: every family in
 * FAMILY_LABELS currently has products, but that is a fact about today's data,
 * not a guarantee.
 */
const FAMILIES = FAMILY_LABELS.map(({ value, label }) => {
  const members = productData
    /* Short names for the filter chip list — suffix stripped so each family
       reads as ingredients, not product-type labels. */
    .filter((p) => skuStyle(p.name).family === value)
    .map((p) => shortProductName(p.name))
    .sort((a, b) => a.localeCompare(b));

  return { value, label, count: members.length, members };
}).filter((f) => f.count > 0);

const Products = () => {
  const [query, setQuery] = useState("");
  const [family, setFamily] = useState<ProductFamily | null>(null);
  const [sort, setSort] = useState<SortOption>("az");
  const [showFilters, setShowFilters] = useState(false);

  /* Derived with useMemo rather than held in state and synced by an effect. The
     old version stored the filtered list in useState and recomputed it inside a
     useEffect, which meant the first paint always showed the unfiltered list and
     the grid was one render behind its own inputs. */
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const result = productData.filter((product) => {
      if (family && skuStyle(product.name).family !== family) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.benefits.some((b) => b.toLowerCase().includes(q)) ||
        product.usage.some((u) => u.toLowerCase().includes(q)) ||
        product.categories.some((c) => c.toLowerCase().includes(q))
      );
    });

    // Sorted on the filter output, never on productData itself — sort() mutates
    // in place, and sorting the imported module array would silently reorder the
    // catalogue for every other page that reads it.
    const byName = (a: Product, b: Product) => a.name.localeCompare(b.name);
    const flagged = (p: Product, flag: "isPopular" | "isNew") => (p[flag] ? 0 : 1);

    switch (sort) {
      case "za":
        return result.sort((a, b) => byName(b, a));
      case "popular":
        return result.sort(
          (a, b) => flagged(a, "isPopular") - flagged(b, "isPopular") || byName(a, b)
        );
      case "newest":
        return result.sort(
          (a, b) => flagged(a, "isNew") - flagged(b, "isNew") || b.id - a.id
        );
      default:
        return result.sort(byName);
    }
  }, [query, family, sort]);

  /* When browsing the full list, products sit under category headers so the
     page reads as a catalogue, not one flat grid. A single active family filter
     still renders one section — the divider names what you are looking at. */
  const grouped = useMemo(
    () =>
      FAMILY_LABELS.map(({ value, label }) => ({
        value,
        label,
        products: filtered.filter((p) => skuStyle(p.name).family === value),
      })).filter((section) => section.products.length > 0),
    [filtered]
  );

  const activeCount = [family, query.trim() || null].filter(Boolean).length;

  const clearAll = () => {
    setQuery("");
    setFamily(null);
    setSort("az");
  };

  /**
   * One category row. A rounded rectangle rather than the pill this used to be:
   * a two-line block with a count needs corners, and a fully-rounded 60px-tall
   * capsule reads as a button that has swallowed a paragraph.
   */
  const pill = (selected: boolean) =>
    cn(
      "block w-full rounded-2xl border px-3 py-2.5 text-left text-sm transition-colors",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      selected
        ? "border-primary bg-primary text-primary-foreground"
        : "border-caramel/60 bg-cream-50 text-umber hover:border-primary hover:text-primary"
    );

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-grow bg-background">
        {/* Products lead the page, so the page title is for screen readers and
            search engines only. The shelf story closes the page instead. */}
        <h1 className="sr-only">Shop Ayusya products</h1>

        {/* ── Filters + grid ── */}
        <div className="container mx-auto px-5 py-12 md:px-8 md:py-16">
          <div className="flex flex-col gap-8 md:flex-row md:gap-10">
            {/* The filter rail. Collapsed behind a toggle under md, always shown
                above it — one markup tree either way, so filter state survives
                the breakpoint instead of being reset by a remount. */}
            <aside
              className={cn(
                "md:sticky md:top-24 md:h-fit md:w-64 md:shrink-0 md:!block",
                showFilters ? "block" : "hidden"
              )}
            >
              <div className="space-y-7 rounded-3xl border border-caramel/40 bg-cream-50 px-3 py-5 shadow-warm md:px-4 md:py-6">
                <div>
                  <label htmlFor="product-search" className="eyebrow">
                    Search
                  </label>
                  <div className="relative mt-3">
                    <Search
                      size={16}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-umber-light"
                    />
                    <input
                      id="product-search"
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Moringa, digestion, dal…"
                      className="w-full rounded-full border border-caramel/60 bg-background py-2.5 pl-10 pr-4 text-sm text-umber placeholder:text-umber-light/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>
                </div>

                {/* Stacked rows rather than a wrap of pills: each row carries a
                    count and its contents, which needs the full width. The rail
                    is 256px, so "Spices & Aromatics · 5" plus five names cannot
                    sit beside anything. */}
                <fieldset>
                  <legend className="eyebrow">Category</legend>
                  <div className="mt-3 space-y-1.5">
                    {FAMILIES.map(({ value, label, count, members }) => {
                      const selected = family === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setFamily(selected ? null : value)}
                          className={pill(selected)}
                        >
                          <span className="flex items-baseline justify-between gap-2">
                            <span className="font-display font-bold">{label}</span>
                            {/* "5 products" in full, not a bare "5": on its own
                                the numeral concatenates with the label in the
                                text layer — "Leafy Greens5" to a screen reader. */}
                            <span
                              className={cn(
                                "shrink-0 text-xs tabular-nums",
                                selected ? "text-primary-foreground/75" : "text-umber-light"
                              )}
                            >
                              {count} {count === 1 ? "product" : "products"}
                            </span>
                          </span>
                          <span
                            className={cn(
                              "mt-1 block text-left text-xs font-normal leading-snug",
                              selected ? "text-primary-foreground/80" : "text-umber-light"
                            )}
                          >
                            {members.join(", ")}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <button
                  type="button"
                  onClick={clearAll}
                  disabled={activeCount === 0}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-caramel/60 py-2.5 font-display text-sm font-semibold text-umber transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <X size={15} aria-hidden="true" />
                  Clear{" "}
                  {activeCount > 0
                    ? `${activeCount} filter${activeCount > 1 ? "s" : ""}`
                    : "filters"}
                </button>
              </div>
            </aside>

            <div className="min-w-0 flex-1">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowFilters(!showFilters)}
                  aria-expanded={showFilters}
                  className="flex items-center gap-2 rounded-full border border-caramel/60 bg-cream-50 px-4 py-2 font-display text-sm font-semibold text-umber md:hidden"
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                  Filters
                  {activeCount > 0 && (
                    <span className="rounded-full bg-primary px-1.5 text-xs text-primary-foreground">
                      {activeCount}
                    </span>
                  )}
                </button>

                {/* aria-live so a screen-reader user hears the count change when
                    they press a filter — otherwise the grid updates silently. */}
                <p aria-live="polite" className="text-sm text-umber-light">
                  Showing{" "}
                  <span className="font-semibold text-umber">{filtered.length}</span> of{" "}
                  {productData.length} products
                </p>

                <div className="flex items-center gap-2">
                  <label htmlFor="sort" className="eyebrow">
                    Sort
                  </label>
                  {/* A native <select>: it gets the platform's own picker on
                      mobile, which beats a custom dropdown at this size. */}
                  <div className="relative">
                    <select
                      id="sort"
                      value={sort}
                      onChange={(e) => setSort(e.target.value as SortOption)}
                      className="appearance-none rounded-full border border-caramel/60 bg-cream-50 py-2 pl-9 pr-4 font-display text-sm font-semibold text-umber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
                        <option key={key} value={key}>
                          {SORT_LABELS[key]}
                        </option>
                      ))}
                    </select>
                    {sort === "za" ? (
                      <ArrowDownAZ
                        size={15}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-bronze-metallic"
                      />
                    ) : (
                      <ArrowUpAZ
                        size={15}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-bronze-metallic"
                      />
                    )}
                  </div>
                </div>
              </div>

              {filtered.length > 0 ? (
                <div className="space-y-14">
                  {grouped.map((section) => (
                    <section key={section.value} aria-labelledby={`cat-${section.value}`}>
                      <div className="mb-7 flex items-center gap-4">
                        <div
                          aria-hidden="true"
                          className="h-px min-w-[2rem] flex-1 bg-gradient-to-r from-transparent via-caramel to-bronze-metallic"
                        />
                        <h2
                          id={`cat-${section.value}`}
                          className="shrink-0 font-wordmark text-2xl font-bold tracking-[0.08em] text-bronze md:text-3xl"
                        >
                          {section.label}
                        </h2>
                        <div
                          aria-hidden="true"
                          className="h-px min-w-[2rem] flex-1 bg-gradient-to-r from-bronze-metallic via-caramel to-transparent"
                        />
                      </div>
                      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                        {section.products.map((product) => (
                          <ProductCard key={product.id} product={product} />
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              ) : (
                <div className="rounded-3xl border border-dashed border-caramel/60 bg-cream-50 px-6 py-20 text-center">
                  <p className="font-display text-xl font-semibold text-primary">
                    Nothing matches that.
                  </p>
                  <p className="mt-3 text-sm text-umber-light">
                    Try a shorter search, or ask us directly — we&apos;ll tell you
                    what fits.
                  </p>
                  <button type="button" onClick={clearAll} className="ayusya-btn mt-7">
                    Clear the search
                  </button>
                </div>
              )}

              <div className="mt-16 rounded-3xl border border-caramel/40 bg-cream-100 p-7 md:p-10">
                <p className="eyebrow">Not sure where to start?</p>
                <h2 className="heading-md mt-3 max-w-xl">
                  Tell us what you cook, and we&apos;ll tell you which two to try
                  first.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-umber-light md:text-base">
                  Add what you want to your list and send it to us in one message —
                  we confirm availability and pricing on WhatsApp, which is also
                  where to ask about bulk and B2B quantities.
                </p>
                <ChapterCTA
                  lead="whatsapp"
                  whatsappLabel="Start a conversation"
                  productsLabel="Back to the story"
                  productsTo="/"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── The shelf story, closing the page ── */}
        <section className="relative overflow-hidden bg-cream-100">
          <div className="pointer-events-none absolute -right-8 -top-10 h-56 w-40 text-sku-moringa/15 md:h-72 md:w-52">
            <LeafMotif animate />
          </div>

          <div className="container relative z-10 mx-auto px-5 py-16 md:px-8 md:py-20">
            <Reveal>
              <p className="eyebrow mb-4">The Shelf</p>
              <h2 className="heading-xl max-w-3xl">
                Thirty harvests, kept.
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="paragraph mt-7 max-w-2xl">
                Every one of these was grown near Gudivada, dehydrated by the sun the
                same week it was cut, and sealed the same day it was milled. Pick
                what your kitchen actually runs out of.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-8">
                <CatalogueLink variant="quiet" label="Browse the full catalogue (PDF)" />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Products;
