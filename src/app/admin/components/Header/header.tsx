import { Plus } from "lucide-react";
import Link from "next/link";


export function Header() {

    return(
        <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-6 mb-6">
          <div className="grid grid-cols-1 gap-4 sm:flex sm:items-center sm:justify-between">
            <h1 className="text-3xl font-bold text-gray-900">
              Gerenciamento de Leads
            </h1>
            <Link className="px-2.5 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive py-2.5 bg-primary text-primary-foreground hover:bg-primary/90 bg-gray-600 hover:bg-gray-700 text-white" href="/capture">
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Novo Lead
            </Link>
          </div>
        </div>
    )
}