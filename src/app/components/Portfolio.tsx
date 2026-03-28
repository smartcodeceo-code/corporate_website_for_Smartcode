import { motion } from "motion/react";
import { Sparkles, ShoppingCart, Gem } from "lucide-react";

const projects = [
  {
    title: "AI-Powered C2C Marketplace",
    category: "Mobile Application",
    description: "A revolutionary consumer-to-consumer mobile marketplace. We integrated advanced AI algorithms for personalized product recommendations, smart search, and automated trust & safety moderation, creating a seamless and secure trading environment.",
    image: "https://images.unsplash.com/photo-1768987439365-ffc51bf0f467?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBzdG9yZSUyMHNjcmVlbiUyMGVjb21tZXJjZXxlbnwxfHx8fDE3NzQ1Nzg5MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: ShoppingCart,
    color: "from-blue-500 to-cyan-500",
    features: ["Smart Recommendations", "AI Moderation", "Real-time Chat", "Secure Payments"]
  },
  {
    title: "Crystal Aura Independent Store",
    category: "E-Commerce Website",
    description: "A customized, visually stunning independent website dedicated to selling premium beaded crystal bracelets. The platform features an AI-driven 'crystal matching' assistant that suggests products based on user mood, zodiac, and intentions.",
    image: "https://images.unsplash.com/photo-1679499774680-a6e5c947e805?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlzdGFsJTIwYmVhZGVkJTIwYnJhY2VsZXQlMjBqZXdlbHJ5fGVufDF8fHx8MTc3NDU3ODkzMHww&ixlib=rb-4.1.0&q=80&w=1080",
    icon: Gem,
    color: "from-purple-500 to-pink-500",
    features: ["AI Stylist Assistant", "Immersive 3D Previews", "Custom Checkout", "Inventory Sync"]
  }
];

export function Portfolio() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-6 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-semibold"
          >
            Featured Work
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight"
          >
            Innovations Brought to Life
          </motion.h2>
          <p className="mt-6 text-lg text-slate-600">
            Discover how we blend beautiful design with powerful AI capabilities to create products that stand out.
          </p>
        </div>

        <div className="space-y-32">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            const Icon = project.icon;

            return (
              <div key={project.title} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-16`}>
                {/* Visuals */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="w-full lg:w-1/2 relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-200 to-slate-100 rounded-[2.5rem] transform -rotate-3 scale-105" />
                  <div className="relative rounded-[2rem] overflow-hidden shadow-2xl bg-white border border-white/50 backdrop-blur-sm group">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  
                  {/* Floating AI Badge */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className={`absolute -bottom-6 ${isEven ? '-right-6' : '-left-6'} bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 z-10`}
                  >
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <Sparkles className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Powered By</p>
                      <p className="text-sm font-bold text-slate-900">Advanced AI</p>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="w-full lg:w-1/2 flex flex-col items-start"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${project.color} shadow-lg text-white`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">{project.category}</span>
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                    {project.title}
                  </h3>
                  
                  <p className="text-lg text-slate-600 leading-relaxed mb-8">
                    {project.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 w-full">
                    {project.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        <span className="text-sm font-medium text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button className="mt-10 px-8 py-4 bg-slate-900 text-white font-semibold rounded-xl hover:bg-blue-600 transition-colors shadow-lg active:scale-95">
                    View Case Study
                  </button>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
