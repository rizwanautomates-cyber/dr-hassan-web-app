import React from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-lg overflow-hidden">
                <img 
                  src="3d logo.jfif" 
                  alt="Dr. Hassan Mahmud Logo" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-bold text-xl text-white">Dr. Hassan Mahmud</span>
            </div>
            <p className="text-sm leading-relaxed">
              Providing advanced surgical care for children and newborns with compassion and expertise. 
              Your child's health is our top priority.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com/drhassanmahmud" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Facebook size={20} /></a>
              <a href="https://twitter.com/drhassanmahmud" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Twitter size={20} /></a>
              <a href="https://instagram.com/drhassanmahmud" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-accent transition-colors">About Doctor</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Our Services</Link></li>
              <li><Link to="/appointment" className="hover:text-accent transition-colors">Book Appointment</Link></li>
              <li><Link to="/patient-portal" className="hover:text-accent transition-colors">Patient Portal</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-6">Services</h3>
            <ul className="space-y-3 text-sm">
              <li>Pediatric Surgery</li>
              <li>Neonatal Surgery</li>
              <li>Laparoscopic Surgery</li>
              <li>Hernia Surgery</li>
              <li>Circumcision</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-6">Contact Info</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="text-accent shrink-0" size={18} />
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Ikram+Hospital+Bhimber+Road+Gujrat" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  Ikram Hospital, Bhimber Road, Gujrat
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="text-accent shrink-0" size={18} />
                <div className="flex flex-col">
                  <span>Ikram: 0533605377-78-79</span>
                  <span>Bashir: 0533730381</span>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail className="text-accent shrink-0" size={18} />
                <span>info@drhassanmahmud.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© {new Date().getFullYear()} Dr. Hassan Mahmud. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/admin" className="hover:text-accent transition-colors">Admin Login</Link>
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
