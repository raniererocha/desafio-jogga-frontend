import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Api from "@/service/api"
import { User, Plus } from "lucide-react"
import Link from "next/link"


export default async function Dashboard() {

  const {data: lastFiveActivities} = await Api.historic.list()
  const {data: stats} = await Api.status.countLeadsByStatus()
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-6 mb-6">
          <div className="grid grid-cols-1 gap-4 sm:flex sm:items-center sm:justify-between">
            <h1 className="text-3xl font-bold text-gray-900">Jogga Leads</h1>
            <div className="flex flex-col items-center gap-3">
              <Link href="/capture">
                <Button className="text-white w-3xs">
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Novo Lead
                </Button>
              </Link>
              <Link href="/admin">
                <Button className="text-white w-3xs">
                  Gerenciar Leads
                </Button>
              </Link>
              
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat) => (
            <Card key={stat.id} className={` border-2`}>
              <CardContent className="p-6">
                <div className="text-center">
                  <h3 className={`text-sm font-semibold mb-2`}>{stat.name}</h3>
                  <div className={`text-4xl font-bold mb-2`}>{stat.count}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

   
        <div className="flex w-full ">
         

         
          <Card className="bg-white w-full">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-gray-900">Atividade Recente</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {lastFiveActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-gray-600" />
                      </div>
                      <span className="text-gray-700 text-sm">{activity.action}</span>
                    </div>
                  </div>
                ))} 
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
