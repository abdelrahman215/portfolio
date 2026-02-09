import { ArrowRight, Code, Shield, Rocket, Database, Globe, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { TrustSection } from '@/app/components/TrustSection';

interface Service {
  icon: React.ReactNode;
  title: string;
  problem: string;
  solution: string;
  result: string;
  gradient: string;
}

export function ServicesPage() {
  const handleContactClick = () => {
    window.dispatchEvent(new CustomEvent('navigate', { detail: 'contact' }));
  };

  const services: Service[] = [
    {
      icon: <Code className="w-12 h-12" />,
      title: 'Web Development',
      gradient: 'from-indigo-500 to-purple-500',
      problem:
        'Your business needs a professional online presence, but outdated or poorly designed websites drive potential clients away and harm your credibility.',
      solution:
        'We build modern, responsive, and fast-loading websites using cutting-edge technologies like Next.js and React. Every site is optimized for performance and user experience.',
      result:
        'Higher conversion rates, improved brand trust, and a website that works flawlessly across all devices—desktop, tablet, and mobile.',
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'Security & Penetration Testing',
      gradient: 'from-purple-500 to-pink-500',
      problem:
        "Your systems are vulnerable to attacks, but you don't have visibility into security gaps. A breach could cost you data, revenue, and reputation.",
      solution:
        'We conduct comprehensive security audits and penetration testing using industry-standard tools like Burp Suite. We identify vulnerabilities before hackers do.',
      result:
        'Enhanced security posture, peace of mind, and compliance with international security standards. Protect your business from costly data breaches.',
    },
    {
      icon: <Rocket className="w-12 h-12" />,
      title: 'Digital Transformation',
      gradient: 'from-pink-500 to-indigo-500',
      problem:
        "Your business processes are manual and inefficient, causing delays, errors, and lost productivity. You're falling behind competitors who have modernized.",
      solution:
        'We analyze your workflows and implement custom digital solutions—from automation to cloud infrastructure—tailored to your specific needs.',
      result:
        'Increased efficiency, reduced operational costs, and the ability to scale your business without adding headcount.',
    },
    {
      icon: <Database className="w-12 h-12" />,
      title: 'Backend & API Development',
      gradient: 'from-indigo-500 to-purple-500',
      problem:
        'Your applications need robust backend systems and APIs, but poor architecture leads to performance issues, security risks, and integration headaches.',
      solution:
        'We design and build scalable backend systems using Node.js, PostgreSQL, and AWS. RESTful and GraphQL APIs that integrate seamlessly with your frontend.',
      result:
        'Reliable, high-performance systems that handle growth, integrate with third-party services, and provide a solid foundation for your business.',
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: 'CMS & WordPress Solutions',
      gradient: 'from-purple-500 to-pink-500',
      problem:
        'You need to manage content easily, but your current system is clunky, slow, or requires technical expertise for simple updates.',
      solution:
        'We develop custom WordPress solutions or headless CMS implementations that give you full control over your content without technical complexity.',
      result:
        'Easy content management, improved SEO, and a flexible system that grows with your business needs.',
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: 'Performance Optimization',
      gradient: 'from-pink-500 to-indigo-500',
      problem:
        'Your website or application is slow, causing high bounce rates and lost sales. Every second of delay costs you customers and revenue.',
      solution:
        'We audit your entire stack and optimize everything—from database queries to frontend assets. Implement caching, CDN, and performance best practices.',
      result:
        'Lightning-fast load times, improved user experience, better SEO rankings, and higher conversion rates.',
    },
  ];

  return (
    <div className="bg-[#0a0a0f]">
      {/* Header */}
      <section className="relative bg-gradient-to-b from-indigo-950/50 to-[#0a0a0f] py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.1),transparent_50%)]" />
        
        <motion.div 
          className="max-w-7xl mx-auto text-center relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Our <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Services</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive digital solutions designed to solve real business problems and deliver
            measurable results.
          </p>
        </motion.div>
      </section>

      {/* Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-12 items-center`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <motion.div 
                className="lg:w-1/2"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative group">
                  <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} rounded-2xl opacity-20 group-hover:opacity-30 transition-opacity blur-xl`} />
                  <div className="relative bg-white/5 backdrop-blur-sm p-10 rounded-2xl border border-white/10">
                    <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center mb-6`}>
                      {service.icon}
                    </div>
                    <h2 className="text-3xl font-bold text-white">
                      {service.title}
                    </h2>
                  </div>
                </div>
              </motion.div>

              <div className="lg:w-1/2 space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="p-6 rounded-xl bg-red-500/10 border border-red-500/20 backdrop-blur-sm hover:bg-red-500/15 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-red-400 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-400 rounded-full" />
                    Problem
                  </h3>
                  <p className="text-gray-300 leading-relaxed">{service.problem}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="p-6 rounded-xl bg-indigo-500/10 border border-indigo-500/20 backdrop-blur-sm hover:bg-indigo-500/15 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-indigo-400 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-indigo-400 rounded-full" />
                    Solution
                  </h3>
                  <p className="text-gray-300 leading-relaxed">{service.solution}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="p-6 rounded-xl bg-green-500/10 border border-green-500/20 backdrop-blur-sm hover:bg-green-500/15 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-green-400 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-400 rounded-full" />
                    Result
                  </h3>
                  <p className="text-gray-300 leading-relaxed">{service.result}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/50 via-purple-950/50 to-pink-950/50" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjAzIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />

        <motion.div
          className="max-w-4xl mx-auto text-center relative z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Let's Discuss Your{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Project
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Schedule a consultation to explore how our services can transform your business.
          </p>
          <motion.button
            onClick={handleContactClick}
            className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold inline-flex items-center gap-2 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">Get Started Today</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600"
              initial={{ x: '100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </motion.div>
      </section>

      {/* Trust Section */}
      <TrustSection />
    </div>
  );
}
