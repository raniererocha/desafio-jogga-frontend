import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function useFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  function handleFilter(param: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      if (param === 'perPage') {
        params.set('page', '1')
      }
      params.set(param, value);
    } else {
      params.delete(param);
    }

    router.replace(`${pathname}?${params.toString()}`);
  }
  function clearFilter() {
    router.replace(pathname);
  }

  const hasFilterActive = searchParams.get("search") || searchParams.get('status') || searchParams.get('perPage')

  return {handleFilter, clearFilter, hasFilterActive, searchParams}
}
