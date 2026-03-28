import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle, Facebook, Twitter, Instagram } from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { toast } from 'react-hot-toast';

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, 'messages'), {
        ...formData,
        createdAt: Date.now(),
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      toast.success('Message sent successfully!');
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12">
      <section className="bg-blue-600 text-white py-20 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Contact Us
          </motion.h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Have questions? We're here to help. Reach out to us via any of the channels below.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 mb-24">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-8">
              <h3 className="text-2xl font-bold text-slate-900">Get in Touch</h3>
              
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Locations</h4>
                    <p className="text-slate-500 text-sm">Ikram Hospital: Bhimber Road, Gujrat</p>
                    <p className="text-slate-500 text-sm">Bashir Hospital: Railway Road, Gujrat</p>
                  </div>
                </div>
                
                <div className="flex gap-4 items-start">
                  <div className="bg-green-100 p-3 rounded-xl text-green-600">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Phone Numbers</h4>
                    <p className="text-slate-500 text-sm">Ikram: 0533605377-78-79</p>
                    <p className="text-slate-500 text-sm">Bashir: 0533730381</p>
                    <a href="https://wa.me/923338415699" className="text-green-600 text-sm font-bold hover:underline">Chat on WhatsApp</a>
                  </div>
                </div>
                
                <div className="flex gap-4 items-start">
                  <div className="bg-purple-100 p-3 rounded-xl text-purple-600">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Email</h4>
                    <p className="text-slate-500 text-sm">info@drhassanmahmud.com</p>
                    <p className="text-slate-500 text-sm">appointments@drhassanmahmud.com</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100">
                  <h4 className="font-bold text-slate-900 mb-4">Follow Us</h4>
                  <div className="flex gap-4">
                    <a href="https://facebook.com/drhassanmahmud" target="_blank" rel="noopener noreferrer" className="bg-blue-50 p-3 rounded-xl text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                      <Facebook size={20} />
                    </a>
                    <a href="https://twitter.com/drhassanmahmud" target="_blank" rel="noopener noreferrer" className="bg-blue-50 p-3 rounded-xl text-blue-400 hover:bg-blue-400 hover:text-white transition-all">
                      <Twitter size={20} />
                    </a>
                    <a href="https://instagram.com/drhassanmahmud" target="_blank" rel="noopener noreferrer" className="bg-pink-50 p-3 rounded-xl text-pink-600 hover:bg-pink-600 hover:text-white transition-all">
                      <Instagram size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Ikram+Hospital+Bhimber+Road+Gujrat" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-slate-200 rounded-3xl h-64 overflow-hidden relative group block"
            >
              <div className="absolute inset-0 flex items-center justify-center bg-slate-900/40 text-white opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <span className="font-bold">View on Google Maps</span>
              </div>
              <img 
                src="https://picsum.photos/seed/map/600/400" 
                alt="Map" 
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
            </a>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-100 space-y-8">
              <h3 className="text-3xl font-bold text-slate-900">Send a Message</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Your Name</label>
                  <input
                    required
                    type="text"
                    className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Email Address</label>
                  <input
                    required
                    type="email"
                    className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Subject</label>
                <input
                  required
                  type="text"
                  className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Message</label>
                <textarea
                  required
                  rows={6}
                  className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>

              <button
                disabled={loading}
                type="submit"
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? 'Sending...' : 'Send Message'} <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
