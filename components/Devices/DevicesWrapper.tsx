"use client";

import { useCallback, useEffect, useState } from "react";
import type { DeviceProps } from "@/types";
import { account } from "@/lib/appwrite";
import Button from "../Button";
import { DevicesList } from "./DevicesList/DevicesList";
import { DevicesTable } from "./DevicesTable/DevicesTable";
import { listDevices } from "@/functions/device/list-devices";
import { useStatus } from "@/hooks/useStatus";
import { useRouter } from "next/navigation";
import {
  DEVICES_CHANGED_EVENT,
  type DevicesChangedDetail,
} from "@/lib/device-events";

import footerLightMobile from "../../assets/images/footer-light-mobile.png";

import { ConfirmationDialog } from "../ConfirmationDialog";
import Image from "next/image";

export function DevicesWrapper({
  deviceNotificationId,
}: {
  deviceNotificationId?: string;
}) {
  const [devices, setDevices] = useState<DeviceProps[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [totalDevices, setTotalDevices] = useState(0);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isRedirectModalOpen, setIsRedirectModalOpen] = useState(false);

  const router = useRouter();
  const { userStatus } = useStatus();

  const limit = 100;

  async function getUserId() {
    const { $id: userId } = await account.get();
    return userId;
  }

  const redirectToPolicePage = () => {
    setIsRedirectModalOpen(false);
    window.open(
      "https://delegaciaonline.pc.pb.gov.br/tipo-ocorrencia",
      "_blank",
      "noopener,noreferrer",
    );
  };

  function showLoadingToast() {
    router.push("/cadastrar-dispositivo");
    setIsLoading(true);
  }

  const getDevices = useCallback(
    async (showLoading = true) => {
      if (showLoading) setIsLoading(true);
      try {
        const userId = await getUserId();
        const result = await listDevices({ userId, limit, page });

        const totalPages = Math.ceil(result.total / limit);
        setDevices(result.documents || []);
        setTotalDevices(result.total || 0);
        setPages(totalPages);
      } catch (err) {
        console.error("Erro ao buscar dispositivos:", err);
      } finally {
        if (showLoading) setIsLoading(false);
      }
    },
    [page, limit],
  );

  useEffect(() => {
    getDevices();
  }, [getDevices]);

  useEffect(() => {
    const handleDevicesChanged = (event: Event) => {
      const detail = (event as CustomEvent<DevicesChangedDetail | undefined>)
        .detail;

      if (detail?.deviceId) {
        setDevices((prevDevices) =>
          prevDevices.map((device) =>
            device.$id === detail.deviceId
              ? {
                  ...device,
                  status: detail.status,
                  is_stolen: detail.is_stolen,
                }
              : device,
          ),
        );
      }

      void getDevices(false);
    };

    window.addEventListener(DEVICES_CHANGED_EVENT, handleDevicesChanged);
    return () => {
      window.removeEventListener(DEVICES_CHANGED_EVENT, handleDevicesChanged);
    };
  }, [getDevices]);

  return (
    <>
      <div className="hidden md:block">
        <DevicesTable
          devices={devices}
          setDevices={setDevices}
          page={page}
          limit={limit}
          totalDevices={totalDevices}
          pages={pages}
          isLoading={isLoading}
          deviceNotificationId={deviceNotificationId}
          setIsRedirectModalOpen={setIsRedirectModalOpen}
        />
        <Button
          onClick={showLoadingToast}
          variant={userStatus === "Ativo" ? "blue" : "disabled"}
          disabled={userStatus !== "Ativo"}
          className="my-3"
        >
          Cadastrar dispositivo
        </Button>
      </div>

      <div className="flex h-[calc(100svh-theme(spacing.40))] flex-col justify-between gap-2 md:hidden">
        <div className="px-1">
          <DevicesList
            devices={devices}
            setDevices={setDevices}
            page={page}
            limit={limit}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
            deviceNotificationId={deviceNotificationId}
            setIsRedirectModalOpen={setIsRedirectModalOpen}
          />
        </div>

        <Image
          src={footerLightMobile}
          alt="brasão do governo da paraíba"
          className="w-full"
        />
      </div>

      <ConfirmationDialog
        title="Alerta cadastrado com sucesso"
        description="Deseja abrir um boletim de ocorrência na Delegacia online da Paraíba?"
        cancelText="Agora não"
        confirmText="Criar boletim"
        isOpen={isRedirectModalOpen}
        onConfirm={() => redirectToPolicePage()}
        onCancel={() => setIsRedirectModalOpen(false)}
      />
    </>
  );
}
