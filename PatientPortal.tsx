import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { LogIn, Calendar, Clock, MapPin, User, LogOut, Loader2 } from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { toast } from 'react-hot-toast';

export default function PatientPortal() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [fetchingAppointments, setFetchingAppointments] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      setFetchingAppointments(true);
      const q = query(
        collection(db, 'appointments'),
        where('email', '==', user.email),
        orderBy('createdAt', 'desc')
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const docs = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setAppointments(docs);
        setFetchingAppointments(false);
      }, (error) => {
        handleFirestoreError(error, OperationType.GET, 'appointments');
        setFetchingAppointments(false);
      });

      return () => unsubscribe();
    } else {
      setAppointments([]);
    }
  }, [user]);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      toast.success('Logged in successfully!');
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Failed to log in.');
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully!');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={48} />
      </div>
    );
  }

  return (
    <div className="py-12 min-h-[80vh]">
      <section className="bg-blue-600 text-white py-20 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Patient Portal
          </motion.h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            View your appointment history and status in one place.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!user ? (
          <div className="max-w-md mx-auto bg-white p-12 rounded-[2.5rem] shadow-xl border border-slate-100 text-center space-y-8">
            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-blue-600">
              <User size={40} />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Welcome Back</h2>
              <p className="text-slate-500">Sign in to view your appointments</p>
            </div>
            <button
              onClick={handleLogin}
              className="w-full flex items-center justify-center gap-3 bg-white border-2 border-slate-200 text-slate-700 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all shadow-sm"
            >
              <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
              Sign in with Google
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4">
                <img 
                  src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} 
                  alt={user.displayName || 'User'} 
                  className="w-16 h-16 rounded-full border-2 border-blue-100"
                />
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{user.displayName}</h3>
                  <p className="text-slate-500 text-sm">{user.email}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-slate-500 hover:text-red-600 font-medium transition-colors"
              >
                <LogOut size={18} /> Sign Out
              </button>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Calendar className="text-blue-600" /> Your Appointments
              </h2>

              {fetchingAppointments ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="animate-spin text-blue-600" size={32} />
                </div>
              ) : appointments.length === 0 ? (
                <div className="bg-white p-12 rounded-3xl border border-dashed border-slate-200 text-center space-y-4">
                  <p className="text-slate-500">No appointments found for this email.</p>
                  <a href="/appointment" className="inline-block text-blue-600 font-bold hover:underline">Book your first appointment</a>
                </div>
              ) : (
                <div className="grid gap-6">
                  {appointments.map((appt) => (
                    <motion.div
                      key={appt.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all"
                    >
                      <div className="flex flex-col md:flex-row justify-between gap-6">
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                              appt.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                              appt.status === 'Cancelled' ? 'bg-red-100 text-red-700' : 
                              'bg-blue-100 text-blue-700'
                            }`}>
                              {appt.status || 'Pending'}
                            </span>
                            <span className="text-slate-400 text-xs">
                              Booked on {new Date(appt.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <h4 className="text-xl font-bold text-slate-900">{appt.childName}</h4>
                          <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-600">
                            <div className="flex items-center gap-2">
                              <MapPin size={16} className="text-blue-500" />
                              {appt.hospital}
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock size={16} className="text-blue-500" />
                              {appt.preferredTime}
                            </div>
                          </div>
                        </div>
                        <div className="md:text-right flex flex-col justify-center">
                          <p className="text-xs text-slate-400 mb-1 uppercase font-bold tracking-widest">Parent/Guardian</p>
                          <p className="font-bold text-slate-900">{appt.parentName}</p>
                          <p className="text-sm text-slate-500">{appt.phone}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
