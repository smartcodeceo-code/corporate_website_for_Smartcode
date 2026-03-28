import { Lightbulb, CodeSquare, Rocket } from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    icon: Lightbulb,
    title: "Technology Consulting",
    description: "Expert guidance to navigate the digital landscape, optimize your IT infrastructure, and align technology with your business strategy.",
    color: "from-amber-400 to-orange-500",
    bg: "bg-orange-50",
    shadow: "shadow-orange-500/20"
  },
  {
    icon: CodeSquare,
    title: "Software Development",
    description: "End-to-end custom software solutions, from robust enterprise applications to engaging mobile experiences tailored to your needs.",
    color: "from-blue-500 to-indigo-600",
    bg: "bg-blue-50",
    shadow: "shadow-blue-500/20"
  },
  {
    icon: Rocket,
    title: "Innovation & Sales",
    description: "Pioneering research, development of cutting-edge tech products, and strategic sales integration powered by the latest AI advancements.",
    color: "from-purple-500 to-pink-500",
    bg: "bg-purple-50",
    shadow: "shadow-purple-500/20"
  }
];

export function Services() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-100 rounded-full blur-[100px] opacity-50" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-purple-100 rounded-full blur-[100px] opacity-50" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-semibold"
          >
            Our Expertise
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight"
          >
            Comprehensive Solutions for the Digital Era
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative p-8 rounded-[2rem] bg-white border border-slate-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                {/* Neumorphic/Glassmorphism subtle background glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-slate-50/50 backdrop-blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-2xl ${service.bg} flex items-center justify-center mb-8 shadow-lg ${service.shadow} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-8 h-8 text-transparent bg-clip-text bg-gradient-to-br ${service.color}`} strokeWidth={2} />
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-20`} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{service.description}</p>
                  
                  <div className="mt-8 flex items-center text-sm font-semibold text-blue-600 group-hover:text-blue-700">
                    Learn more 
                    <motion.span
                      className="ml-2 inline-block"
                      initial={{ x: 0 }}
                      whileHover={{ x: 5 }}
                    >
                      →
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
