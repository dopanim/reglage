import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <img src={logo} alt="University Forum" className="h-12 w-auto brightness-0 invert" />
            <p className="text-sm text-primary-foreground/80 max-w-xs">
              The community platform connecting students, mentors, and university administration.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Navigation</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/forum" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
                  Forum
                </Link>
              </li>
              <li>
                <Link to="/evenements" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/clubs" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
                  Clubs & Associations
                </Link>
              </li>
              <li>
                <Link to="/mentors" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
                  Mentors
                </Link>
              </li>
            </ul>
          </div>

          {/* Ressources */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Resources</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/resources/new-student-guide" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
                  New Student Guide
                </Link>
              </li>
              <li>
                <Link to="/resources/faq" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/resources/community-guidelines" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
                  Community Guidelines
                </Link>
              </li>
              <li>
                <Link to="/resources/terms" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link to="/resources/privacy" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-primary-foreground/70">
                <Mail className="h-4 w-4 text-secondary" />
                universityforum02@gmail.com
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/70">
                <Phone className="h-4 w-4 text-secondary" />
                +237 6XX XXX XXX
              </li>
              <li className="flex items-start gap-3 text-sm text-primary-foreground/70">
                <MapPin className="h-4 w-4 text-secondary mt-0.5" />
                University campus
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <p className="text-center text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} University Forum. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
