import { useState } from 'react';
import { Mail, Phone, MapPin, Calendar, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { TrustSection } from '@/app/components/TrustSection';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { API_BASE_URL } from '@/app/utils/supabase-client';
import { publicAnonKey } from '/utils/supabase/info';
import { toast } from 'sonner';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.service || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/requests`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          client_name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service_type: formData.service,
          message: `${formData.company ? `Company: ${formData.company}\n\n` : ''}${formData.message}`,
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        toast.success('Your message has been sent successfully!');
        setFormData({
          name: '',
          email: '',
          company: '',
          phone: '',
          service: '',
          message: '',
        });
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        const error = await response.json();
        toast.error(error.error || 'Failed to send message');
      }
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
          <motion.h1 
            className="text-4xl md:text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Get in <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Touch</span>
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-400 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Ready to start your project? Schedule a free consultation or send us a message. We
            typically respond within 24 hours.
          </motion.p>
        </motion.div>
      </section>

      {/* Contact Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <motion.div 
              className="lg:col-span-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>

              <div className="space-y-6">
                <motion.div 
                  className="flex items-start gap-4 p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                  whileHover={{ scale: 1.02 }}
                >
                  <Mail className="w-6 h-6 text-indigo-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-white mb-1">Email</h3>
                    <a
                      href="mailto:abdelrahmanmohamedmokhtar1@outlook.com"
                      className="text-gray-400 hover:text-indigo-400 transition-colors break-all"
                    >
                      abdelrahmanmohamedmokhtar1@outlook.com
                    </a>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-start gap-4 p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                  whileHover={{ scale: 1.02 }}
                >
                  <Phone className="w-6 h-6 text-indigo-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-white mb-1">Phone</h3>
                    <a 
                      href="tel:+201000798227"
                      className="text-gray-400 hover:text-indigo-400 transition-colors"
                    >
                      +201000798227
                    </a>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-start gap-4 p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                  whileHover={{ scale: 1.02 }}
                >
                  <MapPin className="w-6 h-6 text-indigo-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-white mb-1">Service Areas</h3>
                    <p className="text-gray-400">EU, MENA, Remote (Worldwide)</p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-start gap-4 p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                  whileHover={{ scale: 1.02 }}
                >
                  <Calendar className="w-6 h-6 text-indigo-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-white mb-1">Availability</h3>
                    <p className="text-gray-400">Monday - Friday, 9:00 AM - 6:00 PM (CET)</p>
                  </div>
                </motion.div>
              </div>

              {/* Calendar Booking */}
              <motion.div 
                className="mt-8 p-6 bg-gradient-to-br from-indigo-950/50 to-purple-950/50 rounded-lg border border-indigo-500/20 backdrop-blur-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                whileHover={{ scale: 1.02 }}
              >
                <h3 className="font-semibold text-white mb-2">Book a Call</h3>
                <p className="text-sm text-gray-400 mb-4">
                  Schedule a free 30-minute consultation to discuss your project.
                </p>
                <Button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white border-0">
                  <Calendar className="w-4 h-4 mr-2" />
                  View Available Times
                </Button>
                <p className="text-xs text-gray-500 mt-2">
                  *Calendar integration placeholder - connects to Calendly or similar service
                </p>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              className="lg:col-span-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="bg-white/5 backdrop-blur-sm p-8 rounded-lg border border-white/10">
                <h2 className="text-2xl font-bold text-white mb-6">Send Us a Message</h2>

                {isSubmitted ? (
                  <motion.div 
                    className="bg-green-500/10 border border-green-500/20 rounded-lg p-6 text-center backdrop-blur-sm"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div 
                      className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring' }}
                    >
                      <Send className="w-8 h-8 text-green-400" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-gray-400">
                      Thank you for contacting us. We'll respond within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name" className="text-gray-300">
                          Full Name <span className="text-red-400">*</span>
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className="mt-1 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <Label htmlFor="email" className="text-gray-300">
                          Email Address <span className="text-red-400">*</span>
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          className="mt-1 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="company" className="text-gray-300">Company Name</Label>
                        <Input
                          id="company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Your Company"
                          className="mt-1 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <Label htmlFor="phone" className="text-gray-300">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 000-0000"
                          className="mt-1 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="service" className="text-gray-300">
                        Service Interested In <span className="text-red-400">*</span>
                      </Label>
                      <select
                        id="service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="mt-1 w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="" className="bg-[#1a1a1f]">Select a service...</option>
                        <option value="web-development" className="bg-[#1a1a1f]">Web Development</option>
                        <option value="security" className="bg-[#1a1a1f]">Security & Penetration Testing</option>
                        <option value="digital-transformation" className="bg-[#1a1a1f]">Digital Transformation</option>
                        <option value="backend-api" className="bg-[#1a1a1f]">Backend & API Development</option>
                        <option value="cms-wordpress" className="bg-[#1a1a1f]">CMS & WordPress Solutions</option>
                        <option value="performance" className="bg-[#1a1a1f]">Performance Optimization</option>
                        <option value="other" className="bg-[#1a1a1f]">Other / Not Sure</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-gray-300">
                        Project Details <span className="text-red-400">*</span>
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project, timeline, and any specific requirements..."
                        rows={6}
                        className="mt-1 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-indigo-500"
                      />
                    </div>

                    <div className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        id="privacy"
                        required
                        className="mt-1 accent-indigo-600"
                      />
                      <Label htmlFor="privacy" className="text-sm text-gray-400">
                        I agree to the privacy policy and consent to being contacted about my
                        inquiry. <span className="text-red-400">*</span>
                      </Label>
                    </div>

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white py-3 border-0"
                      >
                        <Send className="w-5 h-5 mr-2" />
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </Button>
                    </motion.div>
                  </form>
                )}
              </div>

              {/* Note */}
              <motion.div 
                className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <p className="text-sm text-gray-400">
                  <strong className="text-white">Note:</strong> We respect your privacy and will never share your
                  information with third parties. All communication is confidential. For urgent
                  matters, please mention "URGENT" in your message subject.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <TrustSection />
    </div>
  );
}