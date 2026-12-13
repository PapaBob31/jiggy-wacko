import { ChevronRight, ChevronLeft } from "lucide-react";
import { useState } from "react"
import { type ProductData } from "../types"

// `-translate-x-[100%] -translate-x-[200%] -translate-x-[300%] -translate-x-[400%]
// translate-x-[100%] translate-x-[200%] translate-x-[300%]translate-x-[400%]`

export default function ProductCard(
    { product, selectProduct, listStyling, id } : {product: ProductData, selectProduct: (arg: ProductData|null)=>void, listStyling: string, id: string}
) {
    const [slidesMoved, setSlidesMoved] = useState(0);

    function moveSlidesRight() {
        setSlidesMoved(slidesMoved => slidesMoved + 1)
    }

    function moveSlidesLeft() {
        setSlidesMoved(slidesMoved => slidesMoved - 1)
    }
    return (
        <li className="cursor-pointer relative" id={id}>
            <div className="relative cursor-pointer" role="button" tabIndex={0} aria-label="Open shirt details" onClick={()=>selectProduct(product)}>
                <ul className={listStyling}>
                    {product.imgData.map((data, i) => (
                        <li key={i} className={`bg-neutral-100 dark:bg-neutral-300 w-full h-full duration-300 shrink-0 ${slidesMoved < 0 ? "-" : ""}translate-x-[${100 * Math.abs(slidesMoved)}%]`}>
                        <img className="h-[90%] w-auto mx-auto block" src={data.url} width={data.width} height={data.heigth} />
                        </li>
                    ))}
                </ul>
                {product.imgData.length > 1 && (
                    <div className="w-full absolute bottom-1 flex justify-center gap-1">
                        {product.imgData.map((_data, i) => (
                            <button key={i}
                                className={`${Math.abs(slidesMoved) === i ? 
                                    "bg-black border-white" : 
                                    "bg-white border-black"} border-[1px] sm:h-[8px] sm:w-[8px] h-[6px] w-[6px] rounded-full`
                                }
                            >
                            </button>
                        ))}
                    </div>
                )}
            </div>
            <h3 className="font-semibold mt-1 sm:text-base text-sm">{product.name}</h3>
            <span className="text-neutral-800 dark:text-neutral-300 sm:text-base text-sm">₦{product.price.toLocaleString()}</span>
            {product.imgData.length > 1 && (<>
                <button onClick={moveSlidesRight} disabled={slidesMoved == 0}
                    className="absolute sm:top-[45%] top-[40%] sm:left-2 left-0 p-1 cursor-pointer"
                >
                    <ChevronLeft className="text-neutral-600" size={18}/>
                </button>
                <button onClick={moveSlidesLeft} disabled={slidesMoved == -(product.imgData.length-1)}
                    className="absolute sm:top-[45%] top-[40%] sm:right-2 p-1 right-0 cursor-pointer"
                >
                    <ChevronRight className="text-neutral-600" size={18}/>
                </button>
            </>)}
        </li>
    )
}
