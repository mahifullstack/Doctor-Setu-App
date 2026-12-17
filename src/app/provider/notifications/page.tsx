import { NotificationsPanel } from '@/views/panel/NotificationsPanel';

export default function ProviderNotificationsPage() {
  return <NotificationsPanel endpoint="/api/provider/notifications" />;
}
