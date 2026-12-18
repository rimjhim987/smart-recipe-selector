// import React from 'react'
import { FaInstagram, FaYoutube, FaTwitter } from 'react-icons/fa'
import React from 'react'
import { ChefHat, MapPin, Phone, Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-green-950 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <ChefHat size={30} className="text-green-400" />
              <h1 className="text-2xl font-bold">
                Smart Recipe Selector
              </h1>
            </div>

            <h2 className="text-lg font-semibold text-green-300">
              About Us
            </h2>

            <p className="text-gray-300 leading-7 max-w-sm">
              Smart Recipe Selector is your go-to place to discover
              delicious recipes and explore new flavors.
              Our goal is to make cooking simple, enjoyable,
              and inspiring for everyone.
            </p>
          </div>

          {/* Contact Us */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-green-300">
              Contact Us
            </h2>

            <div className="flex items-center gap-3 text-gray-300">
              <Phone size={18} />
              <p>+91 9090909090</p>
            </div>

            <div className="flex items-center gap-3 text-gray-300">
              <Mail size={18} />
              <p>smartrecipes123@gmail.com</p>
            </div>

            <div className="flex items-center gap-3 text-gray-300">
              <MapPin size={18} />
              <p>Knowledge Park 3</p>
            </div>
          </div>

          {/* Follow Us */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-green-300">
              Follow Us
            </h2>

            <div className="flex flex-col gap-4">

              <p className="flex items-center gap-3 text-gray-300 hover:text-green-400 cursor-pointer transition">
                <FaInstagram size={20} />
                Instagram
              </p>

              <p className="flex items-center gap-3 text-gray-300 hover:text-green-400 cursor-pointer transition">
                <FaYoutube size={20} />
                YouTube
              </p>

              <p className="flex items-center gap-3 text-gray-300 hover:text-green-400 cursor-pointer transition">
                <FaTwitter size={20} />
                Twitter
              </p>

            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-green-800 mt-10 pt-6 text-center">

          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Smart Recipe Selector.
            All Rights Reserved.
          </p>

          <p className="text-green-400 text-sm mt-2">
            Made with ❤️ for Food Lovers
          </p>

        </div>

      </div>
    </footer>
  )
}
export default Footer
