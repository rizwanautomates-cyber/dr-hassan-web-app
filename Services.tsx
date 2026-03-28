import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, HeartPulse, Star, Activity, Scissors, Zap } from 'lucide-react';

const services = [
  { 
    id: 'pediatric-surgery',
    title: 'Pediatric Surgery', 
    icon: HeartPulse, 
    desc: 'General surgical care for children from infancy through adolescence, covering a wide range of conditions.',
    details: ['Congenital anomalies', 'Abdominal surgeries', 'Thoracic surgeries', 'Tumor resections']
  },
  { 
    id: 'neonatal-surgery',
    title: 'Neonatal Surgery', 
    icon: ShieldCheck, 
    desc: 'Specialized surgical care for newborns and premature infants with complex medical needs.',
    details: ['Congenital diaphragmatic hernia', 'Intestinal atresia', 'Abdominal wall defects', 'Esophageal atresia']
  },
  { 
    id: 'hernia-surgery',
    title: 'Hernia Surgery', 
    icon: Star, 
    desc: 'Expert repair of inguinal and umbilical hernias in children using minimally invasive techniques.',
    details: ['Inguinal hernia repair', 'Umbilical hernia repair', 'Epigastric hernia repair', 'Hydrocele treatment']
  },
  { 
    id: 'circumcision',
    title: 'Circumcision', 
    icon: Scissors, 
    desc: 'Safe and professional circumcision procedures for infants and children with minimal discomfort.',
    details: ['Newborn circumcision', 'Plastibell method', 'Conventional method', 'Revision circumcision']
  },
  { 
    id: 'laparoscopic-surgery',
    title: 'Laparoscopic Surgery', 
    icon: Zap, 
    desc: 'Minimally invasive keyhole surgery for faster recovery, less pain, and minimal scarring.',
    details: ['Laparoscopic appendectomy', 'Laparoscopic cholecystectomy', 'Diagnostic laparoscopy', 'Laparoscopic orchiopexy']
  },
  { 
    id: 'emergency-pediatric-surgery',
    title: 'Emergency Pediatric Surgery', 
    icon: Activity, 
    desc: '24/7 availability for critical surgical emergencies in children and newborns.',
    details: ['Acute appendicitis', 'Intussusception', 'Testicular torsion', 'Trauma surgery']
  },
];

export default function Services() {
  return (
    <div className="py-12">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Our Specialized Services
          </motion.h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Comprehensive surgical solutions tailored to the unique physiological and emotional needs of children.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-blue-100 transition-all group"
            >
              <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <service.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">{service.desc}</p>
              
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wider">Key Procedures:</h4>
                <ul className="space-y-2">
                  {service.details.map((detail, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <section className="bg-slate-900 text-white rounded-[3rem] p-12 md:p-20 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-400">Common questions about pediatric surgeries.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-blue-400">Is pediatric surgery safe for newborns?</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Yes, neonatal surgery is a specialized field. With advanced technology and specialized techniques, 
                surgeries on newborns are performed with high precision and safety.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-blue-400">How long is the recovery period?</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Recovery varies by procedure. Minimally invasive (laparoscopic) surgeries often allow children to return 
                to normal activities within a few days.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-blue-400">What is laparoscopic surgery?</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                It's a "keyhole" surgery using small incisions and a camera. It results in less pain, smaller scars, 
                and a faster recovery for your child.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-blue-400">How can I prepare my child for surgery?</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                We provide detailed guidance for parents on how to prepare their child emotionally and physically 
                before any surgical procedure.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
