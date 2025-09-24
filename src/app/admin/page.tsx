
import { FilterBar } from "./components/FilterBar/filter-bar";
import Api from "@/service/api";
import { LeadList } from "./components/LeadList/lead-list";
import { Header } from "./components/Header/header";
import { PaginationComponent } from "./components/Pagination/pagination";

interface LeadMAnagementProps {
  searchParams: Promise<{
    search?: string,
    status?: string,
    perPage?: string,
    page?: string
  }>
}

export default async function LeadManagement({searchParams}: LeadMAnagementProps) {
  const {search, status, perPage, page: pageFilter} = await searchParams
  const {page, total, data: leads} = await Api.lead.list(Number(perPage) || 5, Number(pageFilter) || 1, search, status)
  console.log({
    page, total, leads
  })

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <Header />
        <FilterBar />
        <LeadList leads={leads} />
        <PaginationComponent total={total} perPage={Number(perPage) || 5} page={page} />
      </div>
    </div>
  );
}
