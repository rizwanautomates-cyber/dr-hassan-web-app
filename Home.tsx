import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, Phone, ShieldCheck, HeartPulse, ArrowRight, Star, Clock, MapPin, LogIn, User } from 'lucide-react';

const services = [
  { title: 'Pediatric Surgery', icon: HeartPulse, desc: 'Specialized surgical care for children of all ages.' },
  { title: 'Neonatal Surgery', icon: ShieldCheck, desc: 'Advanced surgical interventions for newborns.' },
  { title: 'Laparoscopic Surgery', icon: Star, desc: 'Minimally invasive procedures for faster recovery.' },
];

const testimonials = [
  { name: 'Ahmed Khan', text: 'Dr. Hassan is an amazing surgeon. He treated my son with so much care and patience.', rating: 5 },
  { name: 'Sara Malik', text: 'Highly professional and expert in his field. The best pediatric surgeon in Gujrat.', rating: 5 },
  { name: 'Zainab Bibi', text: 'The surgery went smoothly and the recovery was very fast. Thank you doctor!', rating: 5 },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-accent/10 via-white to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-accent/20 text-secondary px-4 py-2 rounded-full text-sm font-bold tracking-wide uppercase">
              <ShieldCheck size={16} />
              Trusted Pediatric Care
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-primary leading-[1.1]">
              Advanced Surgical Care for <span className="text-secondary">Children & Newborns</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
              Dr. Hassan Mahmud provides expert pediatric and neonatal surgical solutions with a focus on safety, precision, and compassionate care.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/appointment"
                className="bg-secondary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary transition-all flex items-center gap-2 shadow-xl shadow-secondary/20"
              >
                Book Appointment <Calendar size={20} />
              </Link>
              <Link
                to="/patient-portal"
                className="bg-accent text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-secondary hover:text-white transition-all flex items-center gap-2 shadow-xl shadow-accent/20"
              >
                Patient Portal <LogIn size={20} />
              </Link>
            </div>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://picsum.photos/seed/user${i}/100/100`}
                    alt="User"
                    className="w-12 h-12 rounded-full border-4 border-white object-cover"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div>
                <div className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-sm text-slate-500 font-medium">500+ Happy Patients</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-secondary/10 rounded-full blur-3xl -z-10 transform translate-x-12 translate-y-12"></div>
            <div className="relative rounded-[2rem] overflow-hidden border-8 border-white shadow-2xl aspect-[4/5] max-w-md mx-auto">
              <img
                src="dr_hassan_.jpg"
                alt="Dr. Hassan Mahmud"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-primary/90 to-transparent text-white">
                <h3 className="text-2xl font-bold">Dr. Hassan Mahmud</h3>
                <p className="text-accent font-medium">MBBS, FCPS (Pediatric Surgery)</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Patient Portal Section */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/10 blur-3xl rounded-full transform translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 bg-secondary/20 text-accent px-4 py-2 rounded-full text-sm font-bold tracking-wide uppercase">
                <LogIn size={16} />
                Patient Portal
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Manage Your <span className="text-accent">Appointments</span> Online
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed">
                Our new patient portal allows you to securely log in, view your upcoming appointments, and track your surgical journey with Dr. Hassan Mahmud.
              </p>
              <ul className="space-y-4">
                {[
                  'View appointment history',
                  'Check appointment status',
                  'Secure Google login',
                  'Access from any device'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-slate-300">
                    <div className="bg-secondary/20 p-1 rounded-full text-accent">
                      <ArrowRight size={14} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/patient-portal"
                className="inline-flex items-center gap-2 bg-secondary text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-accent hover:text-primary transition-all shadow-xl shadow-secondary/20"
              >
                Access Patient Portal <ArrowRight size={20} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-video rounded-[2.5rem] overflow-hidden border-4 border-white/10 shadow-2xl bg-secondary/20 flex items-center justify-center">
                <div className="text-center space-y-6 p-12">
                  <div className="bg-secondary w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-xl shadow-secondary/40">
                    <User size={40} />
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 w-48 bg-white/10 rounded-full mx-auto"></div>
                    <div className="h-4 w-32 bg-white/10 rounded-full mx-auto opacity-50"></div>
                  </div>
                  <div className="pt-4">
                    <div className="bg-white/10 h-12 w-full rounded-2xl"></div>
                  </div>
                </div>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-6 -right-6 bg-secondary p-6 rounded-3xl shadow-xl animate-bounce">
                <Calendar className="text-white" size={32} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm">Our Expertise</h2>
            <h3 className="text-4xl font-bold text-slate-900">Specialized Surgical Services</h3>
            <p className="text-slate-600">We offer a wide range of surgical procedures tailored for the unique needs of infants, children, and adolescents.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:shadow-blue-100 transition-all group"
              >
                <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <service.icon size={32} />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h4>
                <p className="text-slate-600 mb-6 leading-relaxed">{service.desc}</p>
                <Link to="/services" className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                  Learn More <ArrowRight size={18} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Timings & Location */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h3 className="text-4xl font-bold">Visit Our Clinic</h3>
              <p className="text-slate-400 text-lg">We are available at two convenient locations in Gujrat to serve your family better.</p>
              
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="bg-blue-600/20 p-3 rounded-xl text-blue-500">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-1">Ikram Hospital</h4>
                    <p className="text-slate-400">Bhimber Road, Gujrat</p>
                    <p className="text-blue-400 text-sm font-medium">Ph: 0533605377-78-79</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="bg-blue-600/20 p-3 rounded-xl text-blue-500">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-1">Bashir Hospital</h4>
                    <p className="text-slate-400">Railway Road, Gujrat</p>
                    <p className="text-blue-400 text-sm font-medium">Ph: 0533730381</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="bg-blue-600/20 p-3 rounded-xl text-blue-500">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-1">Clinic Timings</h4>
                    <div className="text-slate-400 space-y-1">
                      <p>Ikram Hospital: Sat – Sun (5 PM – 7 PM)</p>
                      <p>Bashir Hospital: Sat – Sun (4 PM – 7 PM)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-lg p-8 rounded-[2.5rem] border border-white/10">
              <h4 className="text-2xl font-bold mb-8">Patient Testimonials</h4>
              <div className="space-y-8">
                {testimonials.map((t, i) => (
                  <div key={i} className="space-y-4">
                    <div className="flex text-yellow-400">
                      {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={14} fill="currentColor" />)}
                    </div>
                    <p className="italic text-slate-300">"{t.text}"</p>
                    <p className="font-bold text-blue-400">— {t.name}</p>
                    {i < testimonials.length - 1 && <div className="h-px bg-white/10"></div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
