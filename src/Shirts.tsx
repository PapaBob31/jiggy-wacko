import { useState } from "react"
import Footer from "./components/Footer.tsx"
import FullProductView from "./components/FullProductView.tsx";
import type { ProductData, FILTER } from "./types"
import ProductCard from "./components/ProductCard.tsx";
import useProductFilters from "./hooks/useProductFilter.ts"
import FilterButton from "./components/FilterButton.tsx";


export default function Page() {
	const [selectedProduct, setSelectedProduct] =  useState<null|ProductData>(null)
	const availableFilters: FILTER[] = ["MEN", "WOMEN", "WHITE", "BLACK", "PINK"]

	const productsData: ProductData[] = [
		{
			id: "eR1Ju",
			name: "WACKO BOYS T-SHIRT",
      		imgData: [{ url: "/assets/wacko-boy.webp", width: "", heigth: ""}, {url: "/assets/white-shirt-back.webp", width: "", heigth: ""}],
			for: ["MEN", "WOMEN"],
			color: "WHITE",
			description: "Designed with a relaxed yet structured fit that flatters without feeling restrictive.",
			price: 15000,
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "lppdp",
			name: "SWEET MOUTH T-SHRT",
      		imgData: [{ url: "/assets/mouth-open-design.webp", width: "", heigth: "" }, {url: "/assets/white-shirt-back.webp", width: "", heigth: ""}],
			for: ["MEN", "WOMEN"],
			color: "WHITE",
			description: "Designed with a relaxed yet structured fit that flatters without feeling restrictive.",
			price: 15000,
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "NwHFs",
			name: "WACKO BOY T-SHIRT",
      		imgData: [{ url: "/assets/wacko-boy-black.webp", width: "", heigth: "" }, {url: "/assets/black-shirt-back.webp", width: "", heigth: ""}],
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			description: "Designed with a relaxed yet structured fit that flatters without feeling restrictive.",
			price: 15000,
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "Wscgq",
			name: "WACKO GRILLS T-SHIRT",
      		imgData: [{ url: "/assets/wacko-grills.webp", width: "", heigth: ""}, {url: "/assets/black-shirt-back.webp", width: "", heigth: ""}],
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			description: "Designed with a relaxed yet structured fit that flatters without feeling restrictive.",
			price: 15000,
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "brrP3",
			name: "WACKO BONES T-SHIRT",
      		imgData: [{ url: "/assets/wacko-bones.webp", width: "", heigth: ""}, {url: "/assets/black-shirt-back.webp", width: "", heigth: ""}],
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			description: "Designed with a relaxed yet structured fit that flatters without feeling restrictive.",
			price: 15000,
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "HS4pY",
			name: "WACKO MONSTER T-SHIRT",
      		imgData: [{ url: "/assets/wacko-monster.webp", width: "", heigth: "" }, {url: "/assets/white-shirt-back.webp", width: "", heigth: ""}],
			for: ["MEN", "WOMEN"],
			color: "WHITE",
			description: "Designed with a relaxed yet structured fit that flatters without feeling restrictive.",
			price: 15000,
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "8d6UZ",
			name: "GANGSTA BOY T-SHIRT",
      		imgData: [{ url: "/assets/gangsta-boy.webp", width: "", heigth: "" }, {url: "/assets/black-shirt-back.webp", width: "", heigth: ""}],
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			description: "Designed with a relaxed yet structured fit that flatters without feeling restrictive.",
			price: 15000,
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "MkIvN",
			name: "BORN WACKO T-SHIRT",
      		imgData: [{ url: "/assets/born-wacko.webp", width: "", heigth: "" }, {url: "/assets/white-shirt-back.webp", width: "", heigth: ""}],
			for: ["MEN", "WOMEN"],
			color: "WHITE",
			description: "Designed with a relaxed yet structured fit that flatters without feeling restrictive.",
			price: 15000,
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "9BpOK",
			name: "RICH AND WACKO T-SHIRT",
      		imgData: [{ url: "/assets/rich-and-wacko-rt.webp", width: "", heigth: "" }, {url: "/assets/white-shirt-back.webp", width: "", heigth: ""}],
			for: ["MEN", "WOMEN"],
			color: "WHITE",
			description: "Designed with a relaxed yet structured fit that flatters without feeling restrictive.",
			price: 15000,
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "5Bp1K",
			name: "RICH AND WACKO T-SHIRT BROWN",
      		imgData: [{ url: "/assets/rich-and-wacko-bb.webp", width: "", heigth: "" }, {url: "/assets/white-shirt-back.webp", width: "", heigth: ""}],
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			description: "Designed with a relaxed yet structured fit that flatters without feeling restrictive.",
			price: 15000,
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "6epOY",
			name: "RICH AND WACKO T-SHIRT RED",
      		imgData: [{ url: "/assets/rich-and-wacko-rb.webp", width: "", heigth: "" }, {url: "/assets/white-shirt-back.webp", width: "", heigth: ""}],
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			description: "Designed with a relaxed yet structured fit that flatters without feeling restrictive.",
			price: 15000,
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "vPA8U",
			name: "FLY-SHIRT",
			imgData: [{url: "/assets/fly-shirt.webp", width: "", heigth: ""}, {url: "/assets/fly-shirt-back.webp", width: "", heigth: ""}],
			for: ["MEN", "WOMEN"],
			color: "PINK",
			description: "Designed with a relaxed yet structured fit that flatters without feeling restrictive.",
			price: 15000,
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "ByBJW",
			description: "This is the peak of clothing right here. Trending casual wear that gets everyone looking",
			name: `JW REAL SHI TEES`,
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			price: 15000,
			imgData: [{url: "/assets/real-shi-tee.webp", width: "", heigth: ""}],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "K1pog",
			description: "This is the peak of clothing right here. Trending casual wear that gets everyone looking",
			name: `JW SMILEY T-SHIRT`,
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			price: 15000,
			imgData: [{url: "/assets/smiley-tee.webp", width: "", heigth: ""}],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "BLanJ",
			description: "This is the peak of clothing right here. Trending casual wear that gets everyone looking",
			name: `WACKO CAT T-SHIRT`,
			for: ["MEN", "WOMEN"],
			color: "WHITE",
			price: 15000,
      		imgData: [{ url: "/assets/wacko-cat.webp", width: "", heigth: "" }, {url: "/assets/white-shirt-back.webp", width: "", heigth: ""}],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "X86nC",
			description: "This is the peak of clothing right here. Trending casual wear that gets everyone looking",
			name: `WACKO SHARP LONG`,
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			price: 15000,
      		imgData: [{ url: "/assets/jiggy-sharp-long.webp", width: "", heigth: "" }],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "Edh9C",
			description: "Says everything without shouting. Clean, high-contrast typography meets an ultra-soft, lived-in cotton canvas",
			name: `MINIMALIST PRINT BP CENTER ALIGNED`,
			for: ["MEN", "WOMEN"],
			color: "PINK",
			price: 15000,
      		imgData: [{ url: "/assets/minimalist-print-bp-center.webp", width: "", heigth: "" }],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "X06n6",
			description: "Says everything without shouting. Clean, high-contrast typography meets an ultra-soft, lived-in cotton canvas",
			name: `MINIMALIST PRINT BP RIGHT ALIGNED` ,
			for: ["MEN", "WOMEN"],
			color: "PINK",
			price: 15000,
      		imgData: [{ url: "/assets/minimalist-print-bp-right.webp", width: "", heigth: "" }],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "Y2kAh",
			description: "Says more with less. Clean, high-contrast typography meets an ultra-soft, lived-in cotton canvas",
			name: `MINIMALIST PRINT BLACK ON WHITE`,
			for: ["MEN", "WOMEN"],
			color: "WHITE",
			price: 15000,
      		imgData: [{ url: "/assets/minimalist-print-bw.webp", width: "", heigth: "" }],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "Y2kAh",
			description: "Says more with less. Clean, high-contrast typography meets an ultra-soft, lived-in cotton canvas",
			name: `MINIMALIST PRINT BW RIGHT ALIGNED`,
			for: ["MEN", "WOMEN"],
			color: "WHITE",
			price: 15000,
      		imgData: [{ url: "/assets/minimalist-print-bw-right.webp", width: "", heigth: "" }],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "3Ddn0",
			description: "Says everything without shouting. Clean, high-contrast typography meets an ultra-soft, lived-in cotton canvas",
			name: `MINIMALIST PRINT BLACK ON PINK`,
			for: ["MEN", "WOMEN"],
			color: "PINK",
			price: 15000,
      		imgData: [{ url: "/assets/minimalist-print-bp.webp", width: "", heigth: "" }],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "s29Ti",
			description: "Says everything without shouting. Clean, high-contrast typography meets an ultra-soft, lived-in cotton canvas",
			name: `MINIMALIST PRINT WB RIGHT ALIGNED`,
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			price: 15000,
      		imgData: [{ url: "/assets/minimalist-print-wb-right.webp", width: "", heigth: "" }],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "zg9Je",
			description: "Says everything without shouting. Clean, high-contrast typography meets an ultra-soft, lived-in cotton canvas",
			name: `MINIMALIST PRINT WHITE ON BLACK`,
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			price: 15000,
      		imgData: [{ url: "/assets/minimalist-print-wb.webp", width: "", heigth: "" }],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "ggEt7",
			description: "Says everything without shouting. Minimalistic, high-contrast typography meets an ultra-soft, lived-in cotton canvas",
			name: `MINIMALIST PRINT YB RIGHT ALIGNED`,
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			price: 15000,
      		imgData: [{ url: "/assets/minimalist-print-yb-right.webp", width: "", heigth: "" }],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "UO8p5",
			description: "Says more with less. Clean, high-contrast typography meets an ultra-soft, lived-in cotton canvas",
			name: `NEO-TRIBAL PRINT LB CENTER ALIGNED`,
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			price: 15000,
      		imgData: [{ url: "/assets/neo-tribal-print-lb-center.webp", width: "", heigth: "" }],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "Qd55k",
			description: "Says more with less. Clean, Minimalistic high-contrast typography meets an ultra-soft, lived-in cotton canvas",
			name: `NEO-TRIBAL PRINT LEMON ON BLACK`,
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			price: 15000,
      		imgData: [{ url: "/assets/neo-tribal-print-lb.webp", width: "", heigth: "" }],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "SfgOL",
			description: "Says everything without shouting. Minimalistic, high-contrast typography meets an ultra-soft, lived-in cotton canvas",
			name: `NEO-TRIBAL PRINT ORANGE ON BLACK`,
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			price: 15000,
      		imgData: [{ url: "/assets/neo-tribal-print-ob.webp", width: "", heigth: "" }],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "wGv31",
			description: "Says more with less. Clean, high-contrast typography meets an ultra-soft, lived-in cotton canvas",
			name: `NEO-TRIBAL RB CENTER ALIGNED`,
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			price: 15000,
      		imgData: [{ url: "/assets/neo-tribal-print-rb-center.webp", width: "", heigth: "" }],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "L3R99",
			description: "Says more with less. Clean, high-contrast typography meets an ultra-soft, lived-in cotton canvas",
			name: `NEO-TRIBAL RED ON BLACK`,
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			price: 15000,
      		imgData: [{ url: "/assets/neo-tribal-print-rb.webp", width: "", heigth: "" }],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "Q33nX",
			description: "For the unbothered. Ultra-soft, relaxed-fit cotton tee with a design that fits just the vibe",
			name: `JIGGY UNBOTHERED LONG`,
			for: ["MEN", "WOMEN"],
			color: "BLACK",
			price: 15000,
      		imgData: [{ url: "/assets/jiggy-boy-long.webp", width: "", heigth: "" }],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		{
			id: "Q13UX",
			description: "Built for those who wear colour with confidence. Crafted in Bright red colour with a subtle lion print for signifying bravery",
			name: `JIGGY LION PRINT`,
			for: ["MEN", "WOMEN"],
			color: "RED",
			price: 15000,
      		imgData: [{ url: "/assets/lion-jersey.webp", width: "", heigth: "" }],
			sizes: ["S", "M", "L", "XL", "2XL"]
		},
		
	]
	const [productsToDisplay, filter, setFilter] = useProductFilters(productsData) as [ProductData[], FILTER, (arg: FILTER)=>void]

	return (<>
		<h1 className="font-bold text-3xl mt-22 sm:ml-10 ml-5">SHIRTS</h1>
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
						listStyling="flex flex-nowrap overflow-x-hidden xl:h-[20vw] md:h-[30vw] sm:h-[35vw] h-[50vw]"
					/>
				))}
			</ul>
		</section>
		{selectedProduct && <FullProductView data={selectedProduct} closeView={() => setSelectedProduct(null)}/>}
		<Footer/>
	</>)
}
