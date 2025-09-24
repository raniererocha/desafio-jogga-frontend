import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { LeadForm } from "./components/LeadForm/lead-form"

export default async function CadastroPage() {

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white shadow-lg">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Cadastre-se</h1>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
         <LeadForm />
        </CardContent>
      </Card>
    </div>
  )
}
