export default function ProductPagesFooter() {
  function contactUs() {
    const encodedMessage = encodeURIComponent("Hello. I found you through your website. I would like to...");
    window.open(`https://wa.me/${import.meta.env.VITE_VENDOR_PHONE_NUMBER}?text=${encodedMessage}`, '_blank')
  }

  return (
    <section className="bg-black py-8">
      <div className="sm:px-10 px-5 flex md:flex-nowrap flex-wrap gap-4 justify-between text-white items-start">
        <div className="max-md:w-[40%] max-sm:w-[45%] shrink-0">
          <h2 className="md:text-lg font-bold mb-2">GENERAL</h2>
          <ul>
            <li><a href="">About Us</a></li>
            <li><button onClick={contactUs} className="cursor-pointer">Contact Us</button></li>
          </ul>
        </div>
        <div className="max-md:w-[40%] max-sm:w-[45%] shrink-0">
          <h2 className="md:text-lg font-bold mb-2">CUSTOMER SERVICE</h2>
          <ul>
            <li><a href="">Privacy Policy</a></li>
            <li><a href="">Terms of Service</a></li>
          </ul>
        </div>
        <div className="max-md:w-[40%] max-sm:w-[45%] shrink-0">
          <h2 className="md:text-lg font-bold mb-2">SOCIAL MEDIA</h2>
          <ul>
            <li><a href="https://www.instagram.com/jiggywack" target='_blank'>Instagram</a></li>
            <li><a href="https://x.com/jiggywacko" target='_blank'>X</a></li>
            <li><a href="https://www.tiktok.com/@jiggy.wackoo" target='_blank'>Tiktok</a></li>
            <li><a href="https://www.snapchat.com/add/jiggy_wacko" target='_blank'>Snapchat</a></li>
          </ul>
        </div>
        <div className="max-md:w-[40%] max-sm:w-[45%] shrink-0">
          <h2 className="md:text-lg font-bold mb-2">PRODUCTS</h2>
          <ul>
            <li><a href="/jerseys">Jerseys</a></li>
            <li><a href="/shirts">Tees</a></li>
            <li><a href="/joggers">Joggers</a></li>
            <li><a href="/jeans">Jeans</a></li>
            <li><a href="/caps">Caps</a></li>
            <li><a href="/two-piece">Two Piece</a></li>
          </ul>
        </div>
      </div>
    </section>
  )
}