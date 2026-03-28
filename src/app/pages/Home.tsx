import { Hero } from "../components/Hero";
import { Services } from "../components/Services";
import { Portfolio } from "../components/Portfolio";
import { Contact } from "../components/Contact";

export function Home() {
  return (
    <div className="flex flex-col min-h-screen pt-24 pb-16 space-y-32 w-full">
      <Hero />
      <div id="services">
        <Services />
      </div>
      <div id="portfolio">
        <Portfolio />
      </div>
      <div id="about" className="mx-auto max-w-6xl px-6 md:px-8 mt-32">
        <div className="relative isolate rounded-3xl bg-blue-600/5 ring-1 ring-blue-600/10 shadow-[inset_0_0_40px_rgba(37,99,235,0.05)] overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.blue.100),white)] opacity-20" />
          <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-white shadow-xl shadow-blue-600/10 ring-1 ring-blue-50 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center" />
          
          <div className="mx-auto max-w-2xl lg:max-w-4xl py-16 px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-center mb-8">
              Pioneering the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Software Technology</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="mt-4 text-lg leading-8 text-slate-600 mb-6">
                  At Smartcode Technology Co., Ltd., we specialize in comprehensive software technology consulting, end-to-end development services, and the pursuit of technological innovation. 
                </p>
                <p className="text-lg leading-8 text-slate-600 mb-6">
                  We bridge the gap between complex AI capabilities and intuitive user experiences, delivering scalable products that drive real business value and transform industries.
                </p>
                <div className="flex gap-4 items-center mt-8">
                   <div className="flex -space-x-4">
                     {[1, 2, 3, 4].map((i) => (
                       <img
                         key={i}
                         className="w-10 h-10 rounded-full border-2 border-white"
                         src={`https://i.pravatar.cc/100?img=${i + 10}`}
                         alt="Team member"
                       />
                     ))}
                   </div>
                   <p className="text-sm font-medium text-slate-500">Trusted by over <span className="text-blue-600 font-bold">50+</span> innovative teams.</p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-2xl blur-2xl" />
                <img
                  src="https://images.unsplash.com/photo-1646579886741-12b59840c63f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlnaHQlMjBtb2Rlcm4lMjBzb2Z0d2FyZSUyMHRlYW18ZW58MXx8fHwxNzc0NTc4OTMzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Modern Software Team"
                  className="relative rounded-2xl shadow-2xl object-cover h-64 w-full ring-1 ring-white/10"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="contact">
        <Contact />
      </div>
    </div>
  );
}
