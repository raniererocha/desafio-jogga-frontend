"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { useFilter } from "@/hooks/useFilter";
import { BrushCleaning } from "lucide-react";

export function FilterBar() {

    const {clearFilter, handleFilter, hasFilterActive, searchParams } = useFilter()
    return <div className="my-3">
          <div className="items-center gap-4 w-full grid grid-cols-1 sm:flex">
            <Button
            onClick={() => handleFilter("status", "1")}
            >
              Novo
            </Button>
            <Button
            onClick={() => handleFilter("status", "2")}
            >
              Em Contato
            </Button>
             <Button
             onClick={() => handleFilter("status", "3")}
            >
              Convertido
            </Button>
            <div className="flex items-center gap-2 flex-1 ">
              <Input
                placeholder="Buscar..."
                className="flex-1"
                onChange={(e) => {
                  handleFilter("search", e.target.value)
                }}
                value={searchParams.get('search') || ""}
                type="text"
              />
            </div>
            <Select defaultValue={"5"} onValueChange={(value) => {
              handleFilter("perPage", value)
            }}>
                <SelectTrigger>Leads por página</SelectTrigger>
                <SelectContent>
                   <SelectItem value="5">5</SelectItem>
                   <SelectItem value="10">10</SelectItem>
                   <SelectItem value="15">15</SelectItem>
                </SelectContent>
              </Select>

              { hasFilterActive && <Button variant="ghost" onClick={clearFilter}> <BrushCleaning/ > Limpar Filtros</Button>}
          </div>
          
        </div>
}