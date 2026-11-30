import { DevicesWrapper } from "@/components/Devices/DevicesWrapper";
import ProtectedRoute from "@/components/ProtectedRoute";

interface MeusDispositivosProps {
  searchParams: { id?: string };
}

export default async function MyDevicesPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;

  return (
    <ProtectedRoute>
      <div className="flex h-full w-full flex-col justify-center py-3 md:-ml-4 md:mr-1 lg:py-10 lg:pr-4">
        <DevicesWrapper deviceNotificationId={id} />
      </div>
    </ProtectedRoute>
  );
}
