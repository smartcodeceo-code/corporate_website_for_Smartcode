import { motion } from "motion/react";
import { Sparkles, ChevronRight, BrainCircuit } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden w-full min-h-[90vh] flex items-center justify-center pt-20">
      {/* Background with subtle animated gradients */}
      <div className="absolute inset-0 -z-20 bg-slate-50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,#e0f2fe,transparent_70%)]" />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-blue-300/30 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-[10%] left-[10%] w-[400px] h-[400px] bg-purple-300/30 rounded-full blur-[100px]"
        />
      </div>

      <div className="container mx-auto px-6 max-w-6xl grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Column: Text Content */}
        <div className="flex flex-col items-start gap-8 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 border border-white/40 shadow-sm backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-semibold text-slate-700">
              Innovating the Future of Software
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900"
          >
            Smartcode <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600">
              Technology
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl"
          >
            Empowering modern businesses with elite software consulting,
            full-cycle development, and AI-driven innovations that redefine
            possibilities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#portfolio"
              className="group flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/25 active:scale-95"
            >
              Explore Portfolio
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-8 py-4 bg-white text-slate-700 font-semibold rounded-xl border border-slate-200 hover:border-blue-200 hover:bg-blue-50 transition-all shadow-sm active:scale-95"
            >
              Contact Us
            </a>
          </motion.div>
        </div>

        {/* Right Column: Visuals */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative z-10 hidden lg:block"
        >
          {/* Main Abstract Tech Image inside a glass frame */}
          <div className="relative w-full aspect-square rounded-[2.5rem] p-4 bg-white/30 backdrop-blur-2xl border border-white/50 shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-purple-600/10 mix-blend-overlay" />
            <img
              src="https://images.unsplash.com/photo-1752614736972-925f4c90fc04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlnaHQlMjBhYnN0cmFjdCUyMGFydGlmaWNpYWwlMjBpbnRlbGxpZ2VuY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NDU3ODkzMHww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="AI Technology Abstract"
              className="w-full h-full object-cover rounded-[2rem] shadow-inner transform group-hover:scale-105 transition-transform duration-700"
            />
            
            {/* Floating UI Elements (Glassmorphism) */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-12 -left-6 bg-white/80 backdrop-blur-xl p-4 rounded-2xl border border-white/50 shadow-xl flex items-center gap-4"
            >
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">Integration</p>
                <p className="text-sm font-bold text-slate-900">AI Powered</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-16 -right-6 bg-white/80 backdrop-blur-xl p-4 rounded-2xl border border-white/50 shadow-xl flex flex-col gap-2"
            >
              <p className="text-xs font-semibold text-slate-500">System Status</p>
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <p className="text-sm font-bold text-slate-900">Optimal</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
