import { Award, Globe, Lightbulb, Target, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { TrustSection } from '@/app/components/TrustSection';

export function AboutPage() {
  const handleContactClick = () => {
    window.dispatchEvent(new CustomEvent('navigate', { detail: 'contact' }));
  };

  const competencies = [
    {
      icon: Target,
      title: 'Problem-Solving Focus',
      description: 'We analyze your business challenges first, then design technical solutions that address root causes rather than symptoms. Our recommendations are always tied to business outcomes.',
      gradient: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Globe,
      title: 'International Experience',
      description: 'Successfully delivered projects across multiple regions and time zones. We understand cultural nuances, regulatory requirements, and market-specific challenges that affect international projects.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Award,
      title: 'Certified Professional',
      description: 'Industry certifications from Cisco and Ministry of Communications demonstrate our commitment to professional standards, continuous learning, and technical excellence.',
      gradient: 'from-pink-500 to-indigo-500',
    },
    {
      icon: Lightbulb,
      title: 'Modern Technology',
      description: 'We stay current with the latest technologies and best practices. Our tech stack is carefully chosen based on scalability, security, and long-term maintainability.',
      gradient: 'from-indigo-500 to-purple-500',
    },
  ];

  const approach = [
    {
      title: 'Discovery & Analysis',
      description: 'We start by understanding your business goals, target market, and specific challenges. This ensures our solutions align with your strategic objectives.',
    },
    {
      title: 'Strategic Planning',
      description: 'We design solutions with scalability, security, and performance in mind. Every technical decision is documented and justified based on your requirements.',
    },
    {
      title: 'Implementation',
      description: 'Clean, maintainable code following industry best practices. Regular updates and transparent communication throughout the development process.',
    },
    {
      title: 'Testing & Optimization',
      description: 'Comprehensive testing including performance, security, and user experience. Optimization based on real-world usage patterns and metrics.',
    },
    {
      title: 'Launch & Support',
      description: 'Smooth deployment with minimal disruption. Post-launch support to ensure everything runs perfectly and your team is trained on any new systems.',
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
            About <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Us</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Expert digital services provider with a proven track record of delivering results for
            international clients.
          </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Overview */}
          <motion.div 
            className="mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="w-2 h-8 bg-gradient-to-b from-indigo-400 to-purple-400 rounded-full" />
              Professional Expertise
            </h2>
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                We specialize in delivering high-quality digital solutions for businesses
                expanding internationally. With extensive experience across EU and MENA markets, we
                understand the unique challenges of cross-border digital projects.
              </p>
              <p className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                Our approach combines technical excellence with business acumen. We don't just
                build solutions—we solve problems. Every project is approached with a focus on
                measurable outcomes: increased revenue, reduced costs, improved security, or
                enhanced efficiency.
              </p>
              <p className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                Certified by industry-leading organizations including Cisco and the Ministry of
                Communications, we bring professional standards and proven methodologies to every
                engagement.
              </p>
            </div>
          </motion.div>

          {/* Core Competencies */}
          <div className="mb-20">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-white mb-10 flex items-center gap-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="w-2 h-8 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full" />
              Core Competencies
            </motion.h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {competencies.map((comp, index) => {
                const Icon = comp.icon;
                return (
                  <motion.div
                    key={comp.title}
                    className="relative group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${comp.gradient} rounded-xl opacity-0 group-hover:opacity-10 transition-opacity blur-xl`} />
                    <div className="relative bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10 h-full">
                      <div className={`w-12 h-12 bg-gradient-to-br ${comp.gradient} rounded-lg flex items-center justify-center mb-4`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-3">
                        {comp.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed">
                        {comp.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Approach */}
          <motion.div 
            className="mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-10 flex items-center gap-3">
              <span className="w-2 h-8 bg-gradient-to-b from-pink-400 to-indigo-400 rounded-full" />
              Our Approach
            </h2>
            <div className="space-y-6">
              {approach.map((step, index) => (
                <motion.div
                  key={step.title}
                  className="flex gap-6 p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Why Choose Us */}
          <motion.div 
            className="relative group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl opacity-10 blur-xl" />
            <div className="relative bg-gradient-to-br from-indigo-950/50 to-purple-950/50 p-8 md:p-10 rounded-xl border border-indigo-500/20 backdrop-blur-sm">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Why Work With Us</h2>
              <ul className="space-y-4">
                {[
                  { title: 'Results-Driven', description: 'Every project is measured by business outcomes, not just technical delivery.' },
                  { title: 'International Standards', description: 'Compliance with GDPR, security best practices, and accessibility guidelines.' },
                  { title: 'Clear Communication', description: 'No jargon, no surprises. Regular updates and transparent project management.' },
                  { title: 'Long-Term Partnership', description: 'We build solutions that last and provide ongoing support as your business grows.' },
                ].map((item, index) => (
                  <motion.li
                    key={item.title}
                    className="flex items-start gap-3 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full flex items-center justify-center mt-0.5">
                      <span className="w-2 h-2 bg-white rounded-full" />
                    </span>
                    <span className="text-gray-300">
                      <strong className="text-white">{item.title}:</strong> {item.description}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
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
            Let's Work{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Together
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Ready to discuss your project? Schedule a free consultation to explore how we can help
            you achieve your goals.
          </p>
          <motion.button
            onClick={handleContactClick}
            className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold inline-flex items-center gap-2 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">Get in Touch</span>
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
