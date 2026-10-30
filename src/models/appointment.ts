export interface AppointmentRequest {
  doctorId: string;
  doctorName: string;
  patientName: string;
  phoneNumber: string;
  appointmentDate: string;
  timeSlot: 'morning' | 'afternoon' | 'evening';
  notes?: string;
}

export interface AppointmentConfirmation {
  bookingId: string;
  status: 'confirmed' | 'pending';
  message: string;
  details: AppointmentRequest;
}
