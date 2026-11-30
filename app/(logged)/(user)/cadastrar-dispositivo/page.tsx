import { DeviceForm } from "@/components/Forms/DeviceForm";
import ProtectedRoute from "@/components/ProtectedRoute";
export default async function AddDevice() {
  return (
    <>
      <ProtectedRoute>
        <div className="flex h-screen w-full flex-col items-center justify-center py-3 lg:py-5 lg:pr-20">
          <DeviceForm />
        </div>
      </ProtectedRoute>
    </>
  );
}
