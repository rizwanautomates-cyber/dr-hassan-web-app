import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, Hospital, Heart, CheckCircle2 } from 'lucide-react';

const achievements = [
  { icon: GraduationCap, title: 'Education', text: 'MBBS (UHS), FCPS (Pediatric Surgery)' },
  { icon: Award, title: 'Specialization', text: 'Consultant Pediatric & Neonatal Surgeon' },
  { icon: Hospital, title: 'Experience', text: 'Years of expertise in complex pediatric surgeries' },
  { icon: Heart, title: 'Philosophy', text: 'Compassionate care focused on the child\'s comfort' },
];

export default function About() {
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
            About Dr. Hassan Mahmud
          </motion.h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Dedicated to providing the highest quality surgical care for infants, children, and adolescents in Gujrat.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
              <img
                src="dr_hassan_.jpg"
                alt="Dr. Hassan Mahmud"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hidden md:block">
              <div className="text-blue-600 font-bold text-4xl mb-1">10+</div>
              <div className="text-slate-600 font-medium">Years Experience</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-bold text-slate-900">Professional Profile</h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              Dr. Hassan Mahmud is a highly skilled Consultant Pediatric and Neonatal Surgeon based in Gujrat, Pakistan. 
              With an MBBS from UHS and FCPS in Pediatric Surgery, he brings extensive knowledge and precision to every procedure.
            </p>
            <p className="text-slate-600 leading-relaxed">
              His mission is to provide advanced surgical care that is both effective and minimally traumatic for young patients. 
              He believes that every child deserves a healthy start in life, and his surgical expertise is dedicated to making that a reality.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {achievements.map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start p-4 rounded-2xl bg-white border border-slate-100 shadow-sm">
                  <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                    <p className="text-slate-500 text-xs">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Hospitals Section */}
        <section className="bg-slate-50 rounded-[3rem] p-12 md:p-20 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Affiliated Hospitals</h2>
            <p className="text-slate-600">Where Dr. Hassan Mahmud provides his expert services.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center space-y-4">
              <div className="bg-blue-600 p-4 rounded-2xl text-white">
                <Hospital size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Ikram Hospital</h3>
              <p className="text-slate-500">Bhimber Road, Gujrat</p>
              <p className="text-blue-600 font-bold text-sm">Ph: 0533605377-78-79</p>
              <p className="text-sm text-slate-600">Equipped with modern pediatric surgical facilities and specialized neonatal care units.</p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center space-y-4">
              <div className="bg-green-600 p-4 rounded-2xl text-white">
                <Hospital size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Bashir Hospital</h3>
              <p className="text-slate-500">Railway Road, Gujrat</p>
              <p className="text-blue-600 font-bold text-sm">Ph: 0533730381</p>
              <p className="text-sm text-slate-600">A trusted name in healthcare providing comprehensive surgical solutions for children.</p>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-6">
          <h2 className="text-3xl font-bold text-slate-900">Our Care Philosophy</h2>
          <div className="flex justify-center gap-8 flex-wrap">
            {['Child-Centric Care', 'Advanced Technology', 'Compassionate Support', 'Family Involvement'].map((item) => (
              <div key={item} className="flex items-center gap-2 text-blue-600 font-semibold">
                <CheckCircle2 size={18} />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
