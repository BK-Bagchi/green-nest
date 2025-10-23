import { Instagram, Facebook, MessageCircleHeart } from "lucide-react";
// import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-green-900 text-green-100 py-10 px-6 mt-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-wide">
            Green<span className="text-lime-400">Nest</span>
          </h2>
          <p className="text-sm mt-2 opacity-80">
            Bringing nature closer to your home with care and love.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-medium mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              {/* <Link to="/about" className="hover:text-lime-400 duration-200">
                About
              </Link> */}
              <a href="">About</a>
            </li>
            <li>
              {/* <Link to="/contact" className="hover:text-lime-400 duration-200">
                Contact
              </Link> */}
              <a href="">Contact</a>
            </li>
            <li>
              {/* <Link to="/privacy" className="hover:text-lime-400 duration-200">
                Privacy Policy
              </Link> */}
              <a href="">Privacy Policy</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-medium mb-3">Follow Us</h3>
          <div className="flex gap-4">
            <a href="#" className="hover:text-lime-400 duration-200">
              <Instagram size={22} />
            </a>
            <a href="#" className="hover:text-lime-400 duration-200">
              <Facebook size={22} />
            </a>
            <a href="#" className="hover:text-lime-400 duration-200">
              <MessageCircleHeart size={22} />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-green-800 mt-8 pt-4 text-center text-sm opacity-70">
        © 2025 GreenNest. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
