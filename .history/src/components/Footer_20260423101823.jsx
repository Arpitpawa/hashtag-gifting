function Footer() {
  return (
    <footer className="footer-texture pt-16 pb-10 mt-20">

      <div className="max-w-7xl mx-auto px-6">

        {/* TOP GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-sm text-gray-700">

          <div>
            <h4 className="font-semibold mb-4 text-[var(--brown)]">Gifting</h4>
            <ul className="space-y-2">
              <li>Birthday Gifts</li>
              <li>Anniversary Gifts</li>
              <li>Corporate Gifts</li>
              <li>Festive Gifts</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-[var(--brown)]">Help</h4>
            <ul className="space-y-2">
              <li>Track Order</li>
              <li>FAQs</li>
              <li>Return Policy</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-[var(--brown)]">About</h4>
            <ul className="space-y-2">
              <li>Our Story</li>
              <li>Community</li>
              <li>Careers</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-[var(--brown)]">Connect</h4>
            <ul className="space-y-2">
              <li>Email Support</li>
              <li>WhatsApp</li>
              <li>Instagram</li>
            </ul>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="border-t border-[#e5dcd3] my-10"></div>

        {/* BOTTOM */}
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