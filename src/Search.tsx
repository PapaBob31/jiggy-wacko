import { useEffect, useState } from "react"
import { useSearchParams } from "react-router"
import { LoaderCircle, SearchX } from "lucide-react"
import Footer from "./components/Footer.tsx"
import ProductCard from "./components/ProductCard.tsx"
import FullProductView from "./components/FullProductView.tsx"
import FilterButton from "./components/FilterButton.tsx"
import useProductFilters from "./hooks/useProductFilter.ts"
import type { ProductData, FILTER } from "./types"
import { productsData as capsData } from "./Caps.tsx"
import { productsData as jeansData } from "./Jeans.tsx"
import { productsData as jerseysData } from "./Jerseys.tsx"
import { productsData as joggersData } from "./Joggers.tsx"
import { productsData as shirtsData } from "./Shirts.tsx"
import { productsData as TwoPieceData } from "./TwoPiece.tsx"

const allProducts: ProductData[] = [...jerseysData, ...shirtsData, ...joggersData, ...jeansData, ...capsData, ...TwoPieceData]
const allFilters: FILTER[] = ["MEN", "WOMEN", "WHITE", "BLACK", "GREY", "RED", "PINK"]

/**
 * Case-insensitive partial match: every word in the query must appear in
 * the product's color, "for", name or description.
 * Async so the data source can later move to a server without changing the page.
 */
async function searchProducts(query: string): Promise<ProductData[]> {
	const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
	if (terms.length === 0) return []

	return allProducts.filter(product => {
		const searchable = [product.color, ...product.for, product.name, product.description].join(" ").toLowerCase()
		return terms.every(term => searchable.includes(term))
	})
}

export default function Page() {
	const [searchParams] = useSearchParams()
	const query = (searchParams.get("q") ?? "").trim()
	// Results are stored with the query they belong to, so a stale result set means a search is in flight
	const [search, setSearch] = useState<{ query: string; results: ProductData[] } | null>(null)
	const isLoading = search?.query !== query

	useEffect(() => {
		let cancelled = false
		searchProducts(query).then(results => {
			if (!cancelled) setSearch({ query, results })
		})
		return () => { cancelled = true }
	}, [query])

	return (<>
		<section className="sm:px-10 px-5 mt-22 sm:ml-10 min-h-[50vh]">
			<h1 className="font-bold text-3xl">SEARCH RESULTS</h1>
			{query && (
				<p className="text-neutral-600 dark:text-neutral-400 mt-1 break-words">
					{isLoading ? "Searching for" : `${search.results.length} result${search.results.length === 1 ? "" : "s"} for`} "{query}"
				</p>
			)}
			{isLoading ? (
				<div className="flex justify-center py-20" role="status" aria-label="Loading results">
					<LoaderCircle className="animate-spin text-neutral-500" size={36}/>
				</div>
			) : search.results.length === 0 ? (
				<div className="flex flex-col items-center text-center gap-2 py-20 text-neutral-500 dark:text-neutral-400">
					<SearchX size={40}/>
					<p>{query ? "No wears matched your search. Try a different name, color or description." : "Type something in the search bar to find wears."}</p>
				</div>
			) : (
				<SearchResults key={query} products={search.results}/>
			)}
		</section>
		<Footer/>
	</>)
}

// Keyed by query in the parent so the selected filter resets on every new search
function SearchResults({ products }: { products: ProductData[] }) {
	const [selectedProduct, setSelectedProduct] = useState<null|ProductData>(null)
	const [productsToDisplay, filter, setFilter] = useProductFilters(products) as [ProductData[], FILTER, (arg: FILTER)=>void]
	// Only offer filters that at least one result can match
	const availableFilters = allFilters.filter(f => products.some(p => p.color === f || p.for.includes(f)))

	return (<>
		<div className="py-2 mt-8">
			{availableFilters.length > 0 && (
				<ul className="flex flex-wrap gap-2 mb-6">
					{availableFilters.map(filterAvailable => (
						<li key={filterAvailable}><FilterButton value={filterAvailable} currentPageFilter={filter} setFilter={setFilter}/></li>
					))}
				</ul>
			)}
			<ul className="grid xl:grid-cols-5 lg:grid-cols-4 sm:grid-cols-3 grid-cols-2 sm:gap-x-4 sm:gap-y-5 gap-x-2 gap-y-4 mb-8">
				{productsToDisplay.map(product => (
					<ProductCard
						product={product}
						selectProduct={setSelectedProduct}
						key={`${product.id}-${product.name}`}
						id={`${product.id}-${product.name}`}
						listStyling="flex flex-nowrap overflow-x-hidden xl:h-[20vw] md:h-[30vw] sm:h-[35vw] h-[50vw]"
					/>
				))}
			</ul>
		</div>
		{selectedProduct && <FullProductView data={selectedProduct} closeView={() => setSelectedProduct(null)}/>}
	</>)
}
