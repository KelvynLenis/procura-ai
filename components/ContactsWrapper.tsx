"use client";

import { useEffect, useState } from "react";
import type { Contact } from "@/types";
import { listContacts } from "@/functions/contact/list-contacts";
import ClipLoader from "react-spinners/ClipLoader";
import { ContactsTable } from "./Tables/ContactsTable";
import { ContactsList } from "./ContactsList";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ConctactForm } from "./Forms/ConctactForm";
import Button from "./Button";
import { useStatus } from "@/hooks/useStatus";
import Image from "next/image";
import footerLightMobile from "../assets/images/footer-light-mobile.png";

export function ContactsComponent() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { userStatus } = useStatus();

  useEffect(() => {
    const getContacts = async () => {
      const contactsResponse = await listContacts({});

      setContacts(contactsResponse);

      setIsLoading(false);
    };

    getContacts();
  }, []);

  return (
    <>
      {isLoading ? (
        <ClipLoader color="#0F2498" size={25} />
      ) : (
        <>
          <div className="hidden md:flex md:flex-col">
            <ContactsTable contacts={contacts} setContacts={setContacts} />
          </div>
          <div className="flex flex-col md:hidden">
            <div className="px-2">
              <ContactsList contacts={contacts} setContacts={setContacts} />
            </div>
          </div>
          <div className="flex h-[calc(65svh-theme(spacing.38))] w-full flex-col items-center justify-end gap-2 p-1 md:flex-row">
            <span
              className={cn(
                "mt-3 flex self-end font-medium text-gray-500 md:hidden md:self-start",
                contacts.length >= 3 && "text-red-500",
              )}
            >
              {userStatus !== "Ativo"
                ? "Não é possível cadastrar contatos na versão limitada."
                : contacts.length >= 3
                  ? "Você atingiu o limite máximo de contatos cadastrados."
                  : `Você cadastrou ${contacts.length} contatos. Limite máximo de 3
              contatos.`}
            </span>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger className="w-fit self-end md:self-start">
                <Button
                  type="button"
                  variant={userStatus === "Ativo" ? "blue" : "disabled"}
                  disabled={contacts.length >= 3 || userStatus !== "Ativo"}
                  className={cn("mt-4 self-start")}
                >
                  Adicionar contato
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Cadastrar contato</DialogTitle>
                  <DialogDescription className="w-64 text-justify">
                    Adicione um contato de confiança para eventuais contatos de
                    emergência.
                  </DialogDescription>
                </DialogHeader>
                <ConctactForm
                  setContacts={setContacts}
                  setIsOpen={setIsDialogOpen}
                />
              </DialogContent>
            </Dialog>

            <div className="mt-3 rounded-md bg-white p-3 md:hidden">
              <span className="text-procura-ai-dark-blue">
                Os contatos de confiança são notificados sobre cada etapa da
                recuperação dos seus dispositivos, assim você consegue se manter
                informado com mais facilidade.
              </span>
            </div>
          </div>
          <Image
            src={footerLightMobile}
            alt="brasão do governo da paraíba"
            className="mt-[0.5rem] w-full self-end md:hidden"
          />
        </>
      )}
    </>
  );
}
