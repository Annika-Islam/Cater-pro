"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { Search, SlidersHorizontal, RotateCcw, ChevronLeft, ChevronRight, Utensils } from "lucide-react";
import { apiFetch } from "@/lib/api";
import PackageCard from "./PackageCard";
import { PackageCardSkeleton } from "./Skeletons";

export default function PackageExplorer({ initialCategory = "all", compact = false }) {
  const [categories, setCategories] = useState([]);
  const [packages, setPackages] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 1, limit: 9 });
  const [loading, setLoading] = useState(true);
  const [filterError, setFilterError] = useState("");
  const requestIdRef = useRef(0);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 350);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    apiFetch("/api/categories")
      .then((res) => setCategories(res.data || []))
      .catch(() => {});
  }, []);

  const fetchPackages = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setLoading(true);
    setFilterError("");
    const min = minPrice === "" ? null : Number(minPrice);
    const max = maxPrice === "" ? null : Number(maxPrice);
    if ((min !== null && (!Number.isFinite(min) || min < 0)) || (max !== null && (!Number.isFinite(max) || max < 0))) {
      setFilterError("Enter valid non-negative prices.");
      setPackages([]);
      setLoading(false);
      return;
    }
    if (min !== null && max !== null && min > max) {
      setFilterError("Minimum price cannot be greater than maximum price.");
      setPackages([]);
      setLoading(false);
      return;
    }
    try {
      const params = new URLSearchParams();
      if (debouncedSearch.trim()) params.set("search", debouncedSearch.trim());
      if (category && category !== "all") params.set("category", category);
      if (minPrice !== "") params.set("minPrice", minPrice);
      if (maxPrice !== "") params.set("maxPrice", maxPrice);
      params.set("sort", sort);
      params.set("page", String(page));
      params.set("limit", "9");

      const res = await apiFetch(`/api/packages?${params.toString()}`);
      if (requestId !== requestIdRef.current) return;
      setPackages(res.data || []);
      setPagination(res.pagination || { total: 0, page: 1, totalPages: 1, limit: 9 });
    } catch {
      if (requestId === requestIdRef.current) setPackages([]);
    } finally {
      if (requestId === requestIdRef.current) setLoading(false);
    }
  }, [debouncedSearch, category, minPrice, maxPrice, sort, page]);

  useEffect(() => {
    fetchPackages();
  }, [fetchPackages]);

  const clearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setCategory("all");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
    setPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="card-surface p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-espresso-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search catering package by name..."
              aria-label="Search catering packages by name"
              className="input-field pl-10"
            />
          </div>

          <select
            value={category}
            aria-label="Filter by catering category"
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            className="input-field"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>

          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => {
              setMinPrice(e.target.value);
              setPage(1);
            }}
            placeholder="Min Price (BDT)"
            aria-label="Minimum price in BDT"
            className="input-field"
          />

          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value);
              setPage(1);
            }}
            placeholder="Max Price (BDT)"
            aria-label="Maximum price in BDT"
            className="input-field"
          />

          <select
            value={sort}
            aria-label="Sort catering packages"
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            className="input-field"
          >
            <option value="newest">Sort: Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>

        {filterError && <p className="mt-3 text-sm font-medium text-red-600" role="alert">{filterError}</p>}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-espresso-100 pt-3 text-xs text-espresso-600">
          <div className="flex items-center gap-2 font-medium" aria-live="polite">
            <SlidersHorizontal className="h-3.5 w-3.5 text-brand-600" />
            <span>
              Showing <strong className="text-espresso-900">{packages.length}</strong> of{" "}
              <strong className="text-espresso-900">{pagination.total}</strong> available packages
            </span>
          </div>
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear Filters
          </button>
        </div>
      </div>

      {/* Results Grid */}
      {loading ? (
        <div className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${compact ? "xl:grid-cols-3" : "lg:grid-cols-3"}`}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <PackageCardSkeleton key={n} />
          ))}
        </div>
      ) : packages.length === 0 ? (
        <div className="card-surface flex flex-col items-center justify-center py-16 px-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <Utensils className="h-7 w-7" />
          </div>
          <h3 className="mt-4 font-serif text-xl font-bold text-espresso-900">No Matching Packages Found</h3>
          <p className="mt-1 max-w-md text-sm text-espresso-600">
            Try widening your price range, switching categories, or clearing search filters.
          </p>
          <button onClick={clearFilters} className="btn-primary mt-5">
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${compact ? "xl:grid-cols-3" : "lg:grid-cols-3"}`}>
          {packages.map((pkg) => (
            <PackageCard key={pkg._id} pkg={pkg} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <button
            type="button"
            aria-label="Go to previous package results page"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="btn-secondary px-3 py-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Prev
          </button>
          <span className="px-3 text-sm font-semibold text-espresso-700" aria-live="polite">
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <button
            type="button"
            aria-label="Go to next package results page"
            disabled={page >= pagination.totalPages}
            onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
            className="btn-secondary px-3 py-2"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
