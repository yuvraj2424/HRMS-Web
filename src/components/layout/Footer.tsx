import { memo } from "react";
import { Heart, Globe } from "lucide-react";

const Footer = memo(() => {
  return (
    <footer className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white print:hidden">
      <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
       
        <div className="text-sm text-white/90">
          © {new Date().getFullYear()} <span className="font-semibold">Unipolar HRMS</span>. All rights reserved.
        </div>

        <div className="flex items-center gap-1 text-sm text-white/80">
          <Heart className="w-4 h-4 text-pink-300" />
          <span>Empowering workplaces with smart HR solutions</span>
        </div>

        <div className="flex items-center gap-1 text-sm text-white/80">
          <Globe className="w-4 h-4" />
          <span>Powered by <span className="font-semibold text-white">Unipolar Solutions</span></span>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";

export default Footer;
