import type { Lead as LeadInterface } from "@/dto"
import { LeadCard } from "../LeadCard/lead-card"
import Link from "next/link"

interface LeadProps {
    leads: LeadInterface[]
}
export function LeadList({leads}: LeadProps) {
  if (leads.length < 1) {
    return(
      <div className="w-full py-4">
          <Link href='/capture'><p className="text-center">Clique aqui e adicione o seu primeiro Lead!</p></Link>
      </div>
    )
  }
    return(
        <>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {
            leads.map(lead => (<LeadCard key={lead.uuid} {...{...lead}} />))
          }
        </div>
        </>
    )
}