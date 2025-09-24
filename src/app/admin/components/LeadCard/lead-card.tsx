"use client"
import { RedirectToWhatsappDialog } from "@/components/RedirectToWhatsappDialog/redirect-to-whatsapp-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Api from "@/service/api";
import { LeadTagsEnum } from "@/service/api/lead.api";
import { Contact, Contact2, Edit, ExternalLink, Link, RotateCcw } from "lucide-react";
import { revalidateTag } from "next/cache";
import { useRouter } from "next/navigation";
import { useState } from "react";


interface LeadProps {
  id: number
  uuid: string
  name: string
  email: string
  phone: string
  status: LeadStatus
}
interface LeadStatus {
  id: number,
  name: string
}

export function LeadCard(props: LeadProps) {
    const [isOpen, setIsOpen] = useState(false) 
    const lead = props

    const navigation = useRouter()
    const getWhatsappLink = () => {
      return `https://wa.me/${lead.phone.replace(/\D+/g, "")}/?text=Olá, ${
          lead.name.split(" ")[0]
        } esse é o desafio tecnico do Jogga.`
    }

    const handleConfirm = async () => {
      await Api.lead.startChat(lead.uuid)
      setIsOpen(false)
      window.open(getWhatsappLink(), "_blank", "noopener,noreferrer")
    }
    
    return(
      <>
        <Card key={lead.id} className="bg-white shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <Badge className={` text-white mb-3`}>{lead.status.name}</Badge>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{lead.name}</h3>
                    <p className="text-gray-600 mb-1">{lead.email}</p>
                    <p className="text-gray-600">{lead.phone}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
                    <Edit className="w-4 h-4 mr-2" />
                    Editar
                  </Button>
                  <Button onClick={() => setIsOpen(true)} variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Whatsapp
                  </Button>
                </div>
              </CardContent>
            </Card>
            <RedirectToWhatsappDialog isOpen={isOpen} onClose={() => setIsOpen(false)} onConfirm={handleConfirm} />
      </>
    )
}