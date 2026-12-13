import { Outlet, useNavigate, useSearchParams, useLocation } from "react-router"
import { Search, Menu, X } from "lucide-react";
import { useState, useEffect, type FormEvent } from "react"
import ThemeToggle from "./components/ThemeToggle"

function Header() {
    const [smScreenMenuVisible, setSmScreenMenuVisible] = useState(false)
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const currentQuery = searchParams.get("q") ?? ""
    const { pathname, hash } = useLocation()

    useEffect(() => {
        if (!hash) return;
        const id = hash.slice(1);
        const target = document.getElementById(id)

        if  (target) {
            target.scrollIntoView({behavior: "smooth"})
        }
    }, [pathname, hash])

    function search(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const input = e.currentTarget.elements.namedItem("q") as HTMLInputElement
        const query = input.value.trim()
        if (!query) return
        input.blur()
        navigate(`/search?q=${encodeURIComponent(query)}`)
    }

    return (
        <header className="w-screen sm:px-10 px-5 flex sm:gap-20 gap-5 items-center bg-black fixed top-0 py-2 text-white z-30">
            <a href="/"><img src="/assets/logo.png" className="w-12"/></a>
            <form role="search" onSubmit={search} key={currentQuery}
                className="grow focus-within:bg-neutral-800 p-1 outline-1 outline-gray-500 rounded-3xl flex gap-2 items-center"
            >
                <button className="p-1 rounded-full hover:bg-neutral-600 cursor-pointer"><Search size={20}/></button>
                <input type="search" name="q" defaultValue={currentQuery} placeholder="search wears..." aria-label="Search wears" className="outline-none w-full"/>
            </form>
            <div className={`top-0 right-0 ${ smScreenMenuVisible ? "translate-x-0 backdrop-blur-sm" : "max-xl:translate-x-full" }
                duration-300 fixed xl:static xl:flex gap-8 font-semibold xl:w-fit w-screen bg-transparent xl:h-fit h-screen`}
            >
                <nav className={`top-0 right-0 x:py-0 py-4 absolute xl:static xl:flex xl:items-center gap-8 font-semibold xl:w-full w-[70vw] bg-black h-full`}>
                    <div className="flex justify-end items-start xl:hidden">
                        <button className="block cursor-pointer p-2 hover:bg-neutral-800" onClick={() => setSmScreenMenuVisible(false)}>
                            <X color="white" size={20} strokeWidth="4"/>
                        </button>
                    </div>
                    <a href="/" className="block xl:p-0 p-2 mb-2 xl:mb-0 max-sm:hover:bg-neutral-800" onClick={()=>setSmScreenMenuVisible(false)}>HOME</a>
                    <a href="/jerseys" className="block xl:p-0 p-2 mb-2 xl:mb-0 max-sm:hover:bg-neutral-800" onClick={()=>setSmScreenMenuVisible(false)}>JERSEYS</a>
                    <a href="/shirts" className="block xl:p-0 p-2 mb-2 xl:mb-0 max-sm:hover:bg-neutral-800" onClick={()=>setSmScreenMenuVisible(false)}>SHIRTS</a>
                    <a href="/joggers" className="block xl:p-0 p-2 mb-2 xl:mb-0 max-sm:hover:bg-neutral-800" onClick={()=>setSmScreenMenuVisible(false)}>JOGGERS</a>
                    <a href="/jeans" className="block xl:p-0 p-2 mb-2 xl:mb-0 max-sm:hover:bg-neutral-800" onClick={()=>setSmScreenMenuVisible(false)}>JEANS</a>
                    <a href="/two-piece" className="block xl:p-0 p-2 mb-2 xl:mb-0 max-sm:hover:bg-neutral-800" onClick={()=>setSmScreenMenuVisible(false)}>TWO-PIECE</a>
                    <a href="/caps" className="block xl:p-0 p-2 mb-2 xl:mb-0 max-sm:hover:bg-neutral-800" onClick={()=>setSmScreenMenuVisible(false)}>CAPS</a>
                    <div className="xl:p-0 p-2 xl:mb-0 mb-2"><ThemeToggle/></div>
                </nav>
            </div>
            <button className="xl:hidden block cursor-pointer" onClick={() => setSmScreenMenuVisible(true)}>
                <Menu color="white" size={20}/>
            </button>
        </header>
  )
}
export default function Root() {
    return (<>
        <Header/>
        <main className="overflow-x-hidden">
            <Outlet/>
        </main>
    </>)
}
