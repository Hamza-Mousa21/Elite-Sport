import { Link } from "react-router";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg mb-4">About</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link to="/" className="hover:text-primary-foreground">About Us</Link>
              </li>
              <li>
                <Link to="/" className="hover:text-primary-foreground">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/" className="hover:text-primary-foreground">Terms of Service</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link to="/" className="hover:text-primary-foreground">Contact</Link>
              </li>
              <li>
                <Link to="/" className="hover:text-primary-foreground">Help Center</Link>
              </li>
              <li>
                <Link to="/" className="hover:text-primary-foreground">FAQ</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg mb-4">Shipping</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link to="/" className="hover:text-primary-foreground">Shipping Information</Link>
              </li>
              <li>
                <Link to="/" className="hover:text-primary-foreground">Returns</Link>
              </li>
              <li>
                <Link to="/" className="hover:text-primary-foreground">Track Order</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                <Youtube className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; 2026 Elite Sport. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
