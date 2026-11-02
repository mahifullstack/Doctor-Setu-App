import { DoctorController } from '@/controllers/doctorController';
import { HomeView } from '@/views/home/HomeView';

/**
 * Doctor Setu - Homepage Entry Route
 * Pattern: MVC (App Router Page calls Controller -> passes Data to View)
 */
export default function HomePage() {
  // Controller calls (can later be server-side database / API queries)
  const specialities = DoctorController.getSpecialities();
  const initialDoctors = DoctorController.getTopDoctors();
  const verifiedLabs = DoctorController.getVerifiedLabs();

  return (
    <HomeView
      initialDoctors={initialDoctors}
      specialities={specialities}
      verifiedLabs={verifiedLabs}
    />
  );
}
