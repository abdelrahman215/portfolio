import { ExternalLink, ArrowRight, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { TrustSection } from '@/app/components/TrustSection';

interface CaseStudy {
  title: string;
  category: string;
  goal: string;
  approach: string;
  tools: string[];
  outcome: string;
  image: string;
  link?: string;
  gradient: string;
}

export function PortfolioPage() {
  const handleContactClick = () => {
    window.dispatchEvent(new CustomEvent('navigate', { detail: 'contact' }));
  };

  const caseStudies: CaseStudy[] = [
    {
      title: 'E-Commerce Platform Redesign',
      category: 'Web Development',
      gradient: 'from-indigo-500 to-purple-500',
      goal: 'Increase conversion rates and improve mobile user experience for an international retail brand.',
      approach:
        'Complete frontend rebuild using Next.js and React. Implemented modern e-commerce best practices, optimized checkout flow, and integrated payment gateways for EU/MENA markets.',
      tools: ['Next.js', 'React', 'Stripe', 'Tailwind CSS', 'PostgreSQL'],
      outcome:
        '42% increase in conversion rate, 65% faster page load times, and 30% reduction in cart abandonment. Mobile traffic increased by 50%.',
      image: 'ecommerce',
    },
    {
      title: 'Enterprise Security Audit',
      category: 'Security',
      gradient: 'from-purple-500 to-pink-500',
      goal: 'Identify and remediate security vulnerabilities in a financial services application before launching in regulated markets.',
      approach:
        'Comprehensive penetration testing using Burp Suite and manual code review. Tested authentication, API endpoints, data encryption, and compliance with GDPR requirements.',
      tools: ['Burp Suite', 'OWASP ZAP', 'Custom Scripts', 'Security Frameworks'],
      outcome:
        'Identified 12 critical vulnerabilities before launch. All issues remediated, achieving 100% compliance with EU security standards. Client successfully launched without incidents.',
      image: 'security',
    },
    {
      title: 'SaaS Platform Development',
      category: 'Full-Stack Development',
      gradient: 'from-pink-500 to-indigo-500',
      goal: 'Build a scalable multi-tenant SaaS platform for project management targeting remote teams.',
      approach:
        'Designed and built a complete SaaS solution with real-time collaboration features, role-based access control, and comprehensive API. Cloud infrastructure on AWS with auto-scaling.',
      tools: ['Node.js', 'React', 'PostgreSQL', 'AWS', 'Docker', 'Redis'],
      outcome:
        'Platform launched successfully serving 500+ users across 15 countries. 99.9% uptime, sub-100ms API response times, and seamless scaling during peak usage.',
      image: 'saas',
    },
    {
      title: 'Corporate Website & CMS',
      category: 'WordPress Development',
      gradient: 'from-indigo-500 to-purple-500',
      goal: 'Create a professional multilingual website for a consulting firm expanding into MENA markets.',
      approach:
        'Custom WordPress theme development with headless CMS architecture. Implemented multilingual support (English/Arabic), SEO optimization, and content management workflows.',
      tools: ['WordPress', 'React', 'REST API', 'Cloudflare', 'Figma'],
      outcome:
        'Website launched in 3 languages. 80% increase in organic traffic within 3 months. Non-technical team can now manage all content independently.',
      image: 'corporate',
    },
    {
      title: 'API Integration & Automation',
      category: 'Backend Development',
      gradient: 'from-purple-500 to-pink-500',
      goal: 'Automate data synchronization between CRM, accounting, and inventory systems for a logistics company.',
      approach:
        'Built custom middleware with RESTful APIs to connect disparate systems. Implemented real-time data sync, error handling, and monitoring dashboards.',
      tools: ['Node.js', 'Express', 'PostgreSQL', 'RabbitMQ', 'Docker'],
      outcome:
        'Eliminated 15+ hours of manual data entry per week. Real-time inventory visibility across all systems. 95% reduction in data entry errors.',
      image: 'automation',
    },
    {
      title: 'Performance Optimization Project',
      category: 'Optimization',
      gradient: 'from-pink-500 to-indigo-500',
      goal: 'Improve load times and Core Web Vitals for a high-traffic media website losing users due to poor performance.',
      approach:
        'Complete performance audit and optimization. Implemented lazy loading, image optimization, code splitting, CDN integration, and database query optimization.',
      tools: ['Next.js', 'Cloudflare', 'ImageOptim', 'Lighthouse', 'New Relic'],
      outcome:
        '70% faster page loads (from 4.2s to 1.2s). Lighthouse score improved from 45 to 95. Bounce rate decreased by 35%, increasing ad revenue by 28%.',
      image: 'performance',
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
            Our <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Portfolio</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Real projects, real results. See how we've helped businesses across EU, MENA, and
            remote markets achieve their digital goals.
          </p>
        </motion.div>
      </section>

      {/* Case Studies */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.title}
              className="relative group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${study.gradient} rounded-2xl opacity-5 group-hover:opacity-10 transition-opacity blur-xl`} />
              
              <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-white/20 transition-colors">
                <div className="p-8 md:p-12">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <motion.span 
                        className={`inline-block bg-gradient-to-r ${study.gradient} text-white text-sm font-medium px-4 py-2 rounded-full mb-4`}
                        whileHover={{ scale: 1.05 }}
                      >
                        {study.category}
                      </motion.span>
                      <h2 className="text-3xl font-bold text-white">{study.title}</h2>
                    </div>
                    {study.link && (
                      <motion.a
                        href={study.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-400 hover:text-indigo-300 transition-colors"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink className="w-6 h-6" />
                      </motion.a>
                    )}
                  </div>

                  {/* Content Grid */}
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="p-5 rounded-xl bg-white/5 border border-white/10"
                      >
                        <h3 className="text-lg font-semibold text-indigo-400 mb-3 flex items-center gap-2">
                          <span className="w-2 h-2 bg-indigo-400 rounded-full" />
                          Goal
                        </h3>
                        <p className="text-gray-300 leading-relaxed">{study.goal}</p>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="p-5 rounded-xl bg-white/5 border border-white/10"
                      >
                        <h3 className="text-lg font-semibold text-purple-400 mb-3 flex items-center gap-2">
                          <span className="w-2 h-2 bg-purple-400 rounded-full" />
                          Approach
                        </h3>
                        <p className="text-gray-300 leading-relaxed">{study.approach}</p>
                      </motion.div>
                    </div>

                    <div className="space-y-6">
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="p-5 rounded-xl bg-white/5 border border-white/10"
                      >
                        <h3 className="text-lg font-semibold text-pink-400 mb-3 flex items-center gap-2">
                          <span className="w-2 h-2 bg-pink-400 rounded-full" />
                          Tools Used
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {study.tools.map((tool, toolIndex) => (
                            <motion.span
                              key={tool}
                              className="bg-white/10 text-gray-300 text-sm px-3 py-1.5 rounded-lg border border-white/10"
                              initial={{ opacity: 0, scale: 0.8 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.3, delay: toolIndex * 0.05 }}
                              whileHover={{ scale: 1.05, y: -2 }}
                            >
                              {tool}
                            </motion.span>
                          ))}
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="p-5 rounded-xl bg-green-500/10 border border-green-500/20"
                      >
                        <h3 className="text-lg font-semibold text-green-400 mb-3 flex items-center gap-2">
                          <TrendingUp className="w-5 h-5" />
                          Outcome
                        </h3>
                        <p className="text-gray-300 font-medium leading-relaxed">{study.outcome}</p>
                      </motion.div>
                    </div>
                  </div>
                </div>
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
            Ready to Start Your{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Project?
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Let's discuss how we can deliver similar results for your business.
          </p>
          <motion.button
            onClick={handleContactClick}
            className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold inline-flex items-center gap-2 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">Schedule a Consultation</span>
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
