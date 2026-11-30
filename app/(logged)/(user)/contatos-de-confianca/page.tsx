import { ContactsComponent } from "@/components/ContactsWrapper";
import ProtectedRoute from "@/components/ProtectedRoute";

export default async function MyDevicesPage() {
  return (
    <ProtectedRoute>
      <div className="flex h-[calc(100svh-theme(spacing.32))] w-full flex-col justify-start overflow-y-scroll py-3 md:-ml-4 md:mr-1 md:h-full md:overflow-y-hidden md:py-6 lg:pr-4">
        <ContactsComponent />
      </div>
    </ProtectedRoute>
  );
}
