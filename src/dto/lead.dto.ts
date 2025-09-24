import type { Status } from "./status.dto";

export interface Lead {
    id: number,
    uuid: string,
    name: string,
    email: string,
    phone: string,
    status: Status
}

export interface CreateLeadDto {
    name: string,
    email: string,
    phone: string,
}