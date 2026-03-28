import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, User, Phone, Baby, MessageSquare, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { toast } from 'react-hot-toast';

export default function Appointment() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    patientName: '',
    parentName: '',
    phoneNumber: '',
    childAge: '',
    problemDescription: '',
    preferredDate: '',
    preferredTime: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const path = 'appointments';
      await addDoc(collection(db, path), {
        ...formData,
        status: 'pending',
        createdAt: Date.now(),
      });
      setSubmitted(true);
      toast.success('Appointment requested successfully!');
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'appointments');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 text-center max-w-lg w-full"
        >
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 text-green-600">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Request Received!</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Thank you for booking an appointment for <strong>{formData.patientName}</strong>. 
            Our team will contact you shortly at <strong>{formData.phoneNumber}</strong> to confirm the final date and time.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-all"
          >
            Book Another
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="py-12">
      <section className="bg-blue-600 text-white py-20 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Book an Appointment
          </motion.h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Schedule a consultation with Dr. Hassan Mahmud for your child's surgical needs.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 items-start mb-24">
          {/* Info Side */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Clock className="text-blue-600" /> Clinic Hours
              </h3>
              <div className="space-y-4">
                <div className="flex flex-col text-sm border-b border-slate-50 pb-2">
                  <span className="font-bold text-slate-900">Ikram Hospital</span>
                  <div className="flex justify-between items-center text-slate-500">
                    <span>Sat – Sun</span>
                    <span>5:00 PM - 7:00 PM</span>
                  </div>
                </div>
                <div className="flex flex-col text-sm">
                  <span className="font-bold text-slate-900">Bashir Hospital</span>
                  <div className="flex justify-between items-center text-slate-500">
                    <span>Sat – Sun</span>
                    <span>4:00 PM - 7:00 PM</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-100 text-xs text-slate-400 italic">
                  * Emergency cases are handled 24/7. Please call directly for emergencies.
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
              <h3 className="text-xl font-bold text-blue-900 mb-4">Need Help?</h3>
              <p className="text-blue-800/70 text-sm mb-6">
                If you have trouble with the online booking, feel free to call us directly.
              </p>
              <a href="tel:0533605377" className="flex items-center gap-3 text-blue-600 font-bold text-lg">
                <Phone size={20} /> 0533605377-78-79
              </a>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-2">
            <div className="mb-6 flex justify-between items-center px-4">
              <h2 className="text-2xl font-bold text-slate-900">Book Appointment</h2>
              <Link to="/patient-portal" className="text-blue-600 text-sm font-bold hover:underline flex items-center gap-1 bg-blue-50 px-4 py-2 rounded-full">
                Check Status <ArrowRight size={14} />
              </Link>
            </div>
            <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-100 space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Baby size={16} className="text-blue-600" /> Patient Name (Child)
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Enter child's name"
                    className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    value={formData.patientName}
                    onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <User size={16} className="text-blue-600" /> Parent/Guardian Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Enter your name"
                    className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Phone size={16} className="text-blue-600" /> Phone Number
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="e.g. 0300 1234567"
                    className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Baby size={16} className="text-blue-600" /> Child's Age
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. 5 years"
                    className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    value={formData.childAge}
                    onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Calendar size={16} className="text-blue-600" /> Preferred Date
                  </label>
                  <input
                    required
                    type="date"
                    className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Clock size={16} className="text-blue-600" /> Preferred Time
                  </label>
                  <select
                    required
                    className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                  >
                    <option value="">Select a time</option>
                    <option value="4:00 PM">4:00 PM</option>
                    <option value="4:30 PM">4:30 PM</option>
                    <option value="5:00 PM">5:00 PM</option>
                    <option value="5:30 PM">5:30 PM</option>
                    <option value="6:00 PM">6:00 PM</option>
                    <option value="6:30 PM">6:30 PM</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <MessageSquare size={16} className="text-blue-600" /> Problem Description
                </label>
                <textarea
                  rows={4}
                  placeholder="Briefly describe the medical issue..."
                  className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  value={formData.problemDescription}
                  onChange={(e) => setFormData({ ...formData, problemDescription: e.target.value })}
                ></textarea>
              </div>

              <button
                disabled={loading}
                type="submit"
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? 'Processing...' : 'Request Appointment'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
