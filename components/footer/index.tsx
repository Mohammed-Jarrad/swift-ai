import { FOOTER_NAV_LINKS, SOCIAL_LINKS } from "@/constants/data";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="mt-12 max-lg:border-t max-lg:border-primary">
      <div className="relative w-full lg:h-[12rem] grid grid-cols-3 gap-4 max-lg:p-4">
        <RectangleBG />
        {/* Links */}
        <div className="center flex-wrap gap-4 col-span-full lg:col-span-2">
          {FOOTER_NAV_LINKS.map((link) => (
            <Link href={link.href} key={link.title} className="text-sm text-subtitle hover:text-foreground font-medium cursor-pointer">
              {link.title}
            </Link>
          ))}
        </div>
        {/* Social */}
        <div className="center col-span-full lg:col-span-1">
          <p className="me-4">Contact Us</p>
          {SOCIAL_LINKS.map((link) => (
            <Link
              href={link.link}
              key={link.name}
              className="text-sm text-subtitle hover:text-foreground font-medium cursor-pointer size-12 center bg-secondary-600 rounded-full hover:bg-secondary-700 transition-colors group"
              target="_blank"
            >
              <link.icon className="text-primary size-4 group-hover:scale-110 transition-all" />
            </Link>
          ))}
        </div>
      </div>
      <div className="bg-gradient-to-r from-secondary via-primary to-secondary text-center text-secondary font-semibold py-1">
        &copy; SwiftAiCoin2025.
      </div>
    </footer>
  );
};

export default Footer;

function RectangleBG() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1444 240"
      fill="none"
      className="w-full h-full absolute inset-0 pointer-events-none max-lg:hidden"
      preserveAspectRatio="none"
    >
      <path
        d="M1442 240V240C1442 108.556 1335.44 2 1204 2H240C108.556 2 2 108.556 2 240V240"
        stroke="url(#paint0_linear_110_223)"
        strokeWidth="4"
        strokeMiterlimit="10"
      />
      <defs>
        <linearGradient id="paint0_linear_110_223" x1="-2398.05" y1="74.5866" x2="1836.83" y2="350.464" gradientUnits="userSpaceOnUse">
          <stop offset="0.349725" stopColor="#004DF4" stopOpacity="0" />
          <stop offset="0.569189" stopColor="#004DF4" stopOpacity="0" />
          <stop offset="0.739819" stopColor="#42A5F5" />
          <stop offset="0.900449" stopColor="#42A5F5" stopOpacity="0.04" />
          <stop offset="0.946763" stopColor="#BBDFFB" />
        </linearGradient>
      </defs>
    </svg>
  );
}
