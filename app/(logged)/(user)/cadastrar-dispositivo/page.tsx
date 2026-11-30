import { DeviceForm } from "@/components/Forms/DeviceForm";
import ProtectedRoute from "@/components/ProtectedRoute";
export default async function AddDevice() {
  return (
    <>
      <ProtectedRoute>
        <div className="flex h-screen w-full flex-col items-center justify-center py-3 lg:my-20 lg:pr-20 xl:my-10 1.5xl:my-5">
          <DeviceForm />
        </div>
      </ProtectedRoute>
    </>
  );
}
