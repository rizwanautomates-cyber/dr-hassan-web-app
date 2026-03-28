export interface Appointment {
  id?: string;
  patientName: string;
  parentName: string;
  phoneNumber: string;
  childAge: string;
  problemDescription: string;
  preferredDate: string;
  preferredTime: string;
  status: 'pending' | 'completed';
  createdAt: number;
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: number;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
}
