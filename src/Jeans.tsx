import { useState } from "react"
import Footer from "./components/Footer.tsx"
import FullProductView from "./components/FullProductView.tsx";
import type { ProductData, FILTER } from "./types"
import ProductCard from "./components/ProductCard.tsx";
import useProductFilters from "./hooks/useProductFilter.ts"
import FilterButton from "./components/FilterButton.tsx";


export const productsData: ProductData[] = [
	{
		id: "8RpJu",
		name: "WACKO BOOTCUT JEANS",
      	imgData: [{ url: "/assets/wacko-bootcut-jeans.webp", width: "1200", heigth: "1600"}],
		for: ["MEN", "WOMEN"],
		color: "BLACK",
		description: "Designed to sit easily over boots or sneakers. Pair it with any of our tees for a sharper look",
		price: 35000,
		sizes: ["L", "XL", "2XL"]
	},
	{
		id: "lp0dp",
		name: "MULTI-POCKET CARGO JEANS",
      	imgData: [{ url: "/assets/multi-pocket-cargo-jeans.webp", width: "", heigth: "" }],
		for: ["MEN", "WOMEN"],
		color: "BLACK",
		description: "Something extra for the cargo lovers. Designed with a relaxed yet structured fit that flatters without feeling restrictive.",
		price: 35000,
		sizes: ["L", "XL", "2XL"] // what are the sizes of jeans?
	}
]

export default function Page() {
	const [selectedProduct, setSelectedProduct] =  useState<null|ProductData>(null)
	const availableFilters: FILTER[] = ["MEN", "WOMEN", "BLACK"]

	const [productsToDisplay, filter, setFilter] = useProductFilters(productsData) as [ProductData[], FILTER, (arg: FILTER)=>void]

	return (<>
		<h1 className="font-bold text-3xl mt-22 sm:ml-10 ml-5">JEANS</h1>
		<section className="sm:px-10 px-5 py-2 mt-10">
			<ul className="flex flex-wrap gap-2 mb-6">
				{availableFilters.map((filterAvailable, index) => (
					<li key={index}><FilterButton value={filterAvailable} currentPageFilter={filter} setFilter={setFilter}/></li>
				))}
			</ul>
			<ul className="grid xl:grid-cols-5 lg:grid-cols-4 sm:grid-cols-3 grid-cols-2 sm:gap-x-4 sm:gap-y-5 gap-x-2 gap-y-4 mb-8">
				{productsToDisplay.map((product) => (
					<ProductCard
						product={product}
						selectProduct={setSelectedProduct}
						key={product.id}
						id={product.id}
						listStyling="flex flex-nowrap overflow-x-hidden xl:h-[20vw] md:h-[30vw] sm:h-[35vw] h-[50vw]"
					/>
				))}
			</ul>
		</section>
		{selectedProduct && <FullProductView data={selectedProduct} closeView={() => setSelectedProduct(null)}/>}
		<Footer/>
	</>)
}
