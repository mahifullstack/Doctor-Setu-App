import { AppointmentRequest, AppointmentConfirmation } from '@/models';

export class AppointmentController {
  static createAppointment(
    request: AppointmentRequest,
    lang: string = 'en'
  ): AppointmentConfirmation {
    // Generate a unique booking reference
    const bookingId = 'DS-' + Math.floor(100000 + Math.random() * 900000);

    let message = `Congratulations ${request.patientName}! Your appointment with ${request.doctorName} has been successfully scheduled.`;
    if (lang === 'hi') {
      message = `बधाई हो ${request.patientName}! ${request.doctorName} के साथ आपकी अपॉइंटमेंट सफलतापूर्वक दर्ज कर ली गई है।`;
    } else if (lang === 'gu') {
      message = `અભિનંદન ${request.patientName}! ${request.doctorName} સાથે તમારી એપોઇન્ટમેન્ટ સફળતાપૂર્વક નોંધી લેવામાં આવી છે.`;
    }

    return {
      bookingId,
      status: 'confirmed',
      message,
      details: request,
    };
  }
}
