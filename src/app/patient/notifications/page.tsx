import { NotificationsPanel } from '@/views/panel/NotificationsPanel';

export default function PatientNotificationsPage() {
  return <NotificationsPanel endpoint="/api/patient/notifications" />;
}
