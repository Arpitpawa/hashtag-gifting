import { Instagram, Facebook, Twitter } from "lucide-react";

function Footer() {

  return (

    <footer className="bg-gray-900 text-gray-300">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-4">
              Hashtagifting
            </h3>

            <p className="text-gray-400 text-sm">
              Creating personalized gifts that make every moment special.
            </p>

            {/* Social */}

            <div className="flex gap-4 mt-4">

              <Instagram className="cursor-pointer hover:text-white"/>
              <Facebook className="cursor-pointer hover:text-white"/>
              <Twitter className="cursor-pointer hover:text-white"/>

            </div>

          </div>


          {/* Shop */}

          <div>

            <h4 className="text-white font-semibold mb-4">
              Shop
            </h4>

            <ul className="space-y-2 text-sm">

              <li className="hover:text-white cursor-pointer">
                Birthday Gifts
              </li>

              <li className="hover:text-white cursor-pointer">
                Anniversary Gifts
              </li>

              <li className="hover:text-white cursor-pointer">
                Wedding Gifts
              </li>

              <li className="hover:text-white cursor-pointer">
                Custom Gifts
              </li>

            </ul>

          </div>


          {/* Company */}

          <div>

            <h4 className="text-white font-semibold mb-4">
              Company
            </h4>

            <ul className="space-y-2 text-sm">

              <li className="hover:text-white cursor-pointer">
                About Us
              </li>

              <li className="hover:text-white cursor-pointer">
                Contact
              </li>

              <li className="hover:text-white cursor-pointer">
                Privacy Policy
              </li>

              <li className="hover:text-white cursor-pointer">
                Terms
              </li>

            </ul>

          </div>


          {/* Contact */}

          <div>

            <h4 className="text-white font-semibold mb-4">
              Contact
            </h4>

            <ul className="space-y-2 text-sm">

              <li>
                support@hashtagifting.com
              </li>

              <li>
                +91 90000 00000
              </li>

            </ul>

          </div>

        </div>


        {/* Bottom Bar */}

        <div className="border-t border-gray-800 mt-12 pt-6 text-center text-sm text-gray-500">

          © 2026 Hashtagifting. All rights reserved.

        </div>

      </div>

    </footer>

  );
}

export default Footer;