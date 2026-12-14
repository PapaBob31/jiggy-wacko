import { useState } from "react"
import Footer from "./components/Footer.tsx"
import ProductCard from "./components/ProductCard.tsx";
import FullProductView from "./components/FullProductView.tsx";
import type { ProductData, FILTER } from "./types"
import FilterButton from "./components/FilterButton.tsx";
import useProductFilters from "./hooks/useProductFilter.ts";


export const productsData: ProductData[] = [
    {
      id: "t6MFV",
      description: "Relaxed Fit Linen-Blend Shirt & High-Waisted Shorts Set",
      name: `JW SLICK 💋 WEARS`,
      price: 25000,
      imgData: [{url: "/assets/vest-1.webp", width: "1024", heigth: "1280"}],
      for: ["WOMEN"],
      sizes: ["S", "M", "L", "XL"],
      color: "BLACK"
    },
]

export default function Page() {
    const [selectedProduct, setSelectedProduct] =  useState<null|ProductData>(null)
    const availableFilters: FILTER[] = ["WOMEN", "BLACK"]

    const [productsToDisplay, filter, setFilter] = useProductFilters(productsData) as [ProductData[], FILTER, (arg: FILTER)=>void]

    return (<>
        <h1 className="font-bold text-3xl mt-22 sm:ml-10 ml-5">TWO PIECE</h1>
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
                        listStyling="flex flex-nowrap overflow-x-hidden w-full min-h-60 h-[20vw]"
                    />
                ))}
            </ul>
        </section>
        {selectedProduct && <FullProductView data={selectedProduct} closeView={() => setSelectedProduct(null)}/>}
        <Footer/>
    </>)
}
