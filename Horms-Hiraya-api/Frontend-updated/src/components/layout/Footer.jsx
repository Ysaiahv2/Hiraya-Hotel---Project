import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon, XIcon } from "../common/SocialIcons";

export default function Footer() {
  return (
    <footer className="bg-ink text-nude/80">
      <div className="container-hiraya py-16 grid gap-12 md:grid-cols-3">
        <div>
          <p className="font-logo text-2xl text-nude mb-4">HIRAYA</p>
          <p className="font-body text-sm leading-relaxed text-nude/60 max-w-xs">
            A refined retreat where every stay is designed to be effortless, memorable, and truly extraordinary.
          </p>
        </div>

        <div>
          <h4 className="font-display text-xl text-nude mb-5">Contact Us</h4>
          <ul className="space-y-3 font-body text-sm text-nude/70">
            <li className="flex gap-3 items-start">
              <MapPin size={16} className="mt-0.5 shrink-0 text-rose" />
              Cavite State University, Soldiers Hills, Bacoor
            </li>
            <li className="flex gap-3 items-center">
              <Phone size={16} className="text-rose" /> 0991 271 174
            </li>
            <li className="flex gap-3 items-center">
              <Mail size={16} className="text-rose" /> inquiry@hirayahotel.com
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xl text-nude mb-5">Follow Us</h4>
          <div className="flex gap-4">
            {[FacebookIcon, XIcon, InstagramIcon, YoutubeIcon].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="h-10 w-10 rounded-full border border-nude/30 flex items-center justify-center hover:bg-rose hover:border-rose hover:text-ink transition-colors"
                aria-label="Social link"
              >
                <Icon />
              </a>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-2 font-body text-sm text-nude/60">
            <Link to="/rooms" className="hover:text-rose transition-colors w-fit">Rooms</Link>
            <Link to="/about" className="hover:text-rose transition-colors w-fit">About Us</Link>
            <Link to="/contact" className="hover:text-rose transition-colors w-fit">Contact</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-nude/10">
        <p className="container-hiraya py-6 text-xs text-nude/40 font-body">
          © {new Date().getFullYear()} Hiraya Hotel. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
