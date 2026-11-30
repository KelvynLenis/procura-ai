import { EditProfileForm } from "@/components/Forms/EditProfileForm";
import ProtectedRoute from "@/components/ProtectedRoute";

export default async function Perfil() {
  return (
    <>
      <ProtectedRoute>
        <div className="flex h-[calc(100svh-theme(spacing.32))] w-full flex-col justify-start overflow-y-scroll py-4 md:-ml-4 md:mr-1">
          <EditProfileForm />
        </div>
      </ProtectedRoute>
    </>
  );
}
