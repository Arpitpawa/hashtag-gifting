function Footer() {
  return (
    <footer className="footer-texture mt-20">

      

      {/* 🔶 MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 text-sm text-gray-700">

          {/* COLUMN 1 */}
          <div>
            <h4 className="font-semibold mb-4 text-[var(--brown)]">Gifting</h4>
            <ul className="space-y-2">
              <li>House Warming Gifts</li>
              <li>Festive Gifting</li>
              <li>E-Gift Cards</li>
              <li>Corporate Gifts</li>
              <li>Birthday Gifts</li>
            </ul>
          </div>

          {/* COLUMN 2 */}
          <div>
            <h4 className="font-semibold mb-4 text-[var(--brown)]">Shop By Price</h4>
            <ul className="space-y-2">
              <li>Gift Under 1000</li>
              <li>Gift Under 2000</li>
              <li>Gift Under 3000</li>
              <li>Gift Under 5000</li>
            </ul>
          </div>

          {/* COLUMN 3 */}
          <div>
            <h4 className="font-semibold mb-4 text-[var(--brown)]">Accessories</h4>
            <ul className="space-y-2">
              <li>Keychains</li>
              <li>Stationery</li>
              <li>Coffee Mugs</li>
              <li>Shaped Cushions</li>
            </ul>
          </div>

          {/* COLUMN 4 */}
          <div>
            <h4 className="font-semibold mb-4 text-[var(--brown)]">Travel</h4>
            <ul className="space-y-2">
              <li>Passport Holders</li>
              <li>Perfume</li>
              <li>Scarves</li>
              <li>Eyewear Cases</li>
            </ul>
          </div>

          {/* COLUMN 5 */}
          <div>
            <h4 className="font-semibold mb-4 text-[var(--brown)]">Home Decor</h4>
            <ul className="space-y-2">
              <li>Wall Decor</li>
              <li>Planters</li>
              <li>Trunks</li>
              <li>Candles</li>
            </ul>
          </div>

        </div>
{/* 🔶 TOP ILLUSTRATION */}
      <div className="w-full">
        <img
          src="https://img.pikbest.com/backgrounds/20251117/three-wrapped-gifts-with-natural-decorations-on-a-split-green-and-beige-background_12127798.jpg!bwr800"
          alt="footer art"
          className="w-full h-[800px] object-cover"
        />
      </div>
        {/* 🔶 SECOND ROW */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 mt-12 text-sm text-gray-700">

          <div>
            <h4 className="font-semibold mb-4 text-[var(--brown)]">Furniture</h4>
            <ul className="space-y-2">
              <li>Sofa</li>
              <li>Pouffe</li>
              <li>Tables</li>
              <li>Cushions</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-[var(--brown)]">Handbags</h4>
            <ul className="space-y-2">
              <li>Tote Bags</li>
              <li>Sling Bags</li>
              <li>Wallets</li>
              <li>Backpacks</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-[var(--brown)]">Watches</h4>
            <ul className="space-y-2">
              <li>Metal Watches</li>
              <li>Printed Watches</li>
              <li>Watch Straps</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-[var(--brown)]">Help</h4>
            <ul className="space-y-2">
              <li>Track Order</li>
              <li>FAQs</li>
              <li>Returns</li>
              <li>Contact Us</li>
            </ul>
          </div>

        </div>

        {/* 🔶 DIVIDER */}
        <div className="border-t border-[#e5dcd3] my-12"></div>

        {/* 🔶 BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">

          <p>© 2026 Hashtag Gifting</p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <span>Privacy Policy</span>
            <span>Terms</span>
          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;