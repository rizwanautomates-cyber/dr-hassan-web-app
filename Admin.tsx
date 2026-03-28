import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Calendar, 
  MessageSquare, 
  LogOut, 
  Search, 
  Filter, 
  CheckCircle, 
  Trash2, 
  Download,
  User,
  Clock,
  Phone,
  Baby,
  AlertCircle
} from 'lucide-react';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  onAuthStateChanged, 
  signOut,
  User as FirebaseUser 
} from 'firebase/auth';
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  deleteDoc, 
  doc, 
  updateDoc 
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { Appointment, ContactMessage } from '../types';
import { toast } from 'react-hot-toast';
import { format } from 'date-fns';

const ADMIN_EMAIL = "ashrafrizwan341@gmail.com";

export default function Admin() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [activeTab, setActiveTab] = useState<'appointments' | 'messages'>('appointments');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      if (u && u.email === ADMIN_EMAIL) {
        setUser(u);
      } else {
        setUser(null);
        if (u) signOut(auth);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    const qAppts = query(collection(db, 'appointments'), orderBy('createdAt', 'desc'));
    const unsubscribeAppts = onSnapshot(qAppts, (snapshot) => {
      setAppointments(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Appointment)));
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'appointments');
    });

    const qMsgs = query(collection(db, 'messages'), orderBy('createdAt', 'desc'));
    const unsubscribeMsgs = onSnapshot(qMsgs, (snapshot) => {
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ContactMessage)));
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'messages');
    });

    return () => {
      unsubscribeAppts();
      unsubscribeMsgs();
    };
  }, [user]);

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Failed to login. Make sure you are using the admin email.');
    }
  };

  const handleLogout = () => signOut(auth);

  const handleDeleteAppointment = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this appointment?')) return;
    try {
      await deleteDoc(doc(db, 'appointments', id));
      toast.success('Appointment deleted');
    } catch (error) {
      toast.error('Failed to delete appointment');
    }
  };

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    try {
      await updateDoc(doc(db, 'appointments', id), {
        status: currentStatus === 'pending' ? 'completed' : 'pending'
      });
      toast.success('Status updated');
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const exportToCSV = () => {
    const headers = ['Patient', 'Parent', 'Phone', 'Age', 'Date', 'Time', 'Status', 'Problem'];
    const rows = appointments.map(a => [
      a.patientName,
      a.parentName,
      a.phoneNumber,
      a.childAge,
      a.preferredDate,
      a.preferredTime,
      a.status,
      a.problemDescription.replace(/,/g, ';')
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `appointments_${format(new Date(), 'yyyy-MM-dd')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 text-center max-w-md w-full"
        >
          <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 text-blue-600">
            <LayoutDashboard size={40} />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Admin Portal</h2>
          <p className="text-slate-600 mb-8">Please sign in with your authorized Google account to access the dashboard.</p>
          <button
            onClick={handleLogin}
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition-all"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-6 h-6" />
            Sign in with Google
          </button>
          <div className="mt-6 flex items-center gap-2 justify-center text-amber-600 text-sm font-medium">
            <AlertCircle size={14} /> Only authorized emails can access this panel.
          </div>
        </motion.div>
      </div>
    );
  }

  const filteredAppointments = appointments.filter(a => 
    a.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.parentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.phoneNumber.includes(searchTerm)
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sidebar / Header */}
      <header className="bg-white border-b border-slate-200 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <h1 className="font-bold text-xl text-slate-900 flex items-center gap-2">
                <LayoutDashboard className="text-blue-600" /> Admin Dashboard
              </h1>
              <nav className="hidden md:flex gap-4">
                <button
                  onClick={() => setActiveTab('appointments')}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'appointments' ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-50'}`}
                >
                  Appointments ({appointments.length})
                </button>
                <button
                  onClick={() => setActiveTab('messages')}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'messages' ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-50'}`}
                >
                  Messages ({messages.length})
                </button>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-sm font-bold text-slate-900">{user.displayName}</span>
                <span className="text-[10px] text-slate-500">{user.email}</span>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'appointments' ? (
          <div className="space-y-6">
            {/* Actions Bar */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  placeholder="Search by name or phone..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button
                onClick={exportToCSV}
                className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all"
              >
                <Download size={18} /> Export CSV
              </button>
            </div>

            {/* Table */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Patient & Parent</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Contact</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Schedule</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredAppointments.map((appt) => (
                      <tr key={appt.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900 flex items-center gap-1">
                              <Baby size={14} className="text-blue-500" /> {appt.patientName}
                            </span>
                            <span className="text-xs text-slate-500 flex items-center gap-1">
                              <User size={12} /> {appt.parentName} ({appt.childAge})
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <a href={`tel:${appt.phoneNumber}`} className="text-sm font-medium text-blue-600 hover:underline flex items-center gap-1">
                            <Phone size={14} /> {appt.phoneNumber}
                          </a>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col text-xs">
                            <span className="font-bold text-slate-700 flex items-center gap-1">
                              <Calendar size={12} /> {appt.preferredDate}
                            </span>
                            <span className="text-slate-500 flex items-center gap-1">
                              <Clock size={12} /> {appt.preferredTime}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                            appt.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {appt.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => handleToggleStatus(appt.id!, appt.status)}
                              className={`p-2 rounded-lg transition-colors ${
                                appt.status === 'completed' ? 'text-amber-600 hover:bg-amber-50' : 'text-green-600 hover:bg-green-50'
                              }`}
                              title={appt.status === 'completed' ? 'Mark Pending' : 'Mark Completed'}
                            >
                              <CheckCircle size={18} />
                            </button>
                            <button
                              onClick={() => handleDeleteAppointment(appt.id!)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredAppointments.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                          No appointments found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-6">
            {messages.map((msg) => (
              <div key={msg.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-2xl text-blue-600">
                      <MessageSquare size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{msg.name}</h4>
                      <p className="text-xs text-slate-500">{msg.email} • {format(msg.createdAt, 'MMM d, yyyy HH:mm')}</p>
                    </div>
                  </div>
                  <button
                    onClick={async () => {
                      if (window.confirm('Delete message?')) {
                        await deleteDoc(doc(db, 'messages', msg.id!));
                        toast.success('Message deleted');
                      }
                    }}
                    className="text-slate-400 hover:text-red-600 p-2 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-sm font-bold text-slate-700 mb-2">Subject: {msg.subject}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{msg.message}</p>
                </div>
              </div>
            ))}
            {messages.length === 0 && (
              <div className="text-center py-12 text-slate-500">No messages yet.</div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
