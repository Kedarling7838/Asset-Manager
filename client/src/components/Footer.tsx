import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-accent text-accent-foreground pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <h3 className="font-display text-2xl font-bold text-yellow-400">Karnataka Tourism</h3>
            <p className="text-sm opacity-90 leading-relaxed">
              Experience the land of colors, flavors, and timeless heritage. From the royal splendor of Mysore to the pristine beaches of Gokarna.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#" className="hover:text-yellow-400 transition-colors">About Us</a></li>
              <li><a href="/destinations" className="hover:text-yellow-400 transition-colors">Destinations</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">KSTDC Hotels</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Jungle Lodges</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Golden Chariot</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Contact Info</h4>
            <ul className="space-y-4 text-sm opacity-90">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-yellow-400 shrink-0" />
                <span>Department of Tourism,<br/>Government of Karnataka,<br/>Bengaluru - 560001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-yellow-400" />
                <span>+91 80 2235 2828</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-yellow-400" />
                <span>info@karnatakatourism.org</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Connect With Us</h4>
            <div className="flex gap-4">
              <a href="#" className="bg-white/10 hover:bg-yellow-400 hover:text-black p-2 rounded-full transition-all">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-yellow-400 hover:text-black p-2 rounded-full transition-all">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-yellow-400 hover:text-black p-2 rounded-full transition-all">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-yellow-400 hover:text-black p-2 rounded-full transition-all">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
            <div className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10">
              <p className="text-xs text-center opacity-70">Official Tourism Partner</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center text-sm opacity-60">
          <p>© {new Date().getFullYear()} Department of Tourism, Government of Karnataka. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
