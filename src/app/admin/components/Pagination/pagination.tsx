import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "@/components/ui/pagination";
import Link from "next/link";


interface PaginationComponentProps {
    total: number
    page: number
    perPage: number
}
export function PaginationComponent({page, perPage, total}: PaginationComponentProps) {
    console.log({
        page, perPage, total
    })
    return(
        <div className="w-full">
         <Pagination>
        {Array.from({ length: total }, (_, i) => {
          const pageNum = i + 1;
          const params = new URLSearchParams();
          params.set("page", pageNum.toString());
          params.set("perPage", perPage.toString());

          console.log(pageNum === page, page, pageNum)

          return (
            <PaginationLink
              key={pageNum}
              href={`?${params.toString()}`}
              className={`px-3 py-1 border rounded data-[active=true]:bg-foreground data-[active=true]:text-white`}
              isActive={pageNum === page}
            >
              {pageNum}
            </PaginationLink>
          );
        })}
      </Pagination>
        </div>
    )
}