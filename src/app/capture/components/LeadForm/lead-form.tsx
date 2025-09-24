"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreateLeadSchema } from "@/dto/lead.schema";
import type { CreateLeadDto } from "@/dto";
import Api from "@/service/api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { RedirectToWhatsappDialog } from "@/components/RedirectToWhatsappDialog/redirect-to-whatsapp-dialog";
import { revalidateTag } from "next/cache";
import { LeadTagsEnum } from "@/service/api/lead.api";

export function LeadForm() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState("");
  const [leadUuid, setLeadUuid] = useState("")
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(CreateLeadSchema),
  });
  const navigate = useRouter();
  const onSubmit = async (data: CreateLeadDto) => {
    setWhatsappLink(
      () =>
        `https://wa.me/${data.phone.replace(/\D+/g, "")}/?text=Olá, ${
          data.name.split(" ")[0]
        } esse é o desafio tecnico do Jogga.`
    );
    const result = await Api.lead.create(data);
    reset({
      email: "",
      name: "",
      phone: "",
    });
    if (result.statusCode !== 201) {
      return toast.error(result.data.message);
    }
    toast.success("Lead cadastrado com sucesso!");
    setLeadUuid(result.data.uuid)
    setIsDialogOpen(true);
  };
  const onConfirm = async () => {
    await Api.lead.startChat(leadUuid)
    navigate.push(whatsappLink);
  };
  function formatPhone(value: string) {
    return value
      .replace(/\D/g, "") // tira não números
      .replace(/^(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2")
      .slice(0, 15);
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div>
        <Label className="my-2">
          Nome Completo <span className="text-red-500">*</span>
        </Label>
        <Input
          type="text"
          placeholder="John Doe"
          className="w-full"
          {...register("name")}
        />
        {errors.name && (
          <Label className="my-1 italic text-red-500">
            {errors.name.message}
          </Label>
        )}
      </div>
      <div>
        <Label className="my-2">
          Email Profissional <span className="text-red-500">*</span>
        </Label>
        <Input
          type="email"
          placeholder="john.doe@email.com"
          className="w-full"
          {...register("email")}
        />
        {errors.email && (
          <Label className="my-1 italic text-red-500">
            {errors.email.message}
          </Label>
        )}
      </div>
      <div>
        <Label className="my-2">
          Telefone <span className="text-red-500">*</span>
        </Label>
        <Input
          type="text"
          placeholder="(83) 98888-8888"
          className="w-full"
          {...register("phone")}
          onChange={(e) => {
            e.target.value = formatPhone(e.target.value);
          }}
        />
        {errors.phone && (
          <Label className="my-1 italic text-red-500">
            {errors.phone.message}
          </Label>
        )}
      </div>
      <div className="pt-4">
        <Button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 text-lg font-medium"
        >
          Cadastrar
        </Button>
        <RedirectToWhatsappDialog
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          onConfirm={onConfirm}
        />
      </div>
    </form>
  );
}
