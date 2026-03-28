import { Code2, Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-slate-900 pt-16 pb-8 text-slate-300">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-2xl font-bold text-white mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                <Code2 size={20} />
              </div>
              <span>Smartcode<span className="text-blue-500">Tech</span></span>
            </div>
            <p className="text-slate-400 mb-6 max-w-sm">
              Empowering businesses with intelligent software technology, customized development, and innovative AI solutions.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 rounded-full bg-slate-800 hover:bg-blue-600 transition-colors text-white">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-800 hover:bg-blue-600 transition-colors text-white">
                <Linkedin size={18} />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-800 hover:bg-blue-600 transition-colors text-white">
                <Github size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-blue-400 transition-colors">Portfolio</a></li>
              <li><a href="#about" className="hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Smartcode Technology Co., Ltd. All rights reserved.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-1">
            Designed with <span className="text-blue-500">AI</span> integration
          </p>
        </div>
      </div>
    </footer>
  );
}
