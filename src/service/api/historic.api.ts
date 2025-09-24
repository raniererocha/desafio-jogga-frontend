import { LeadHistoryInterface } from "@/dto"

const API_URL_BASE = "http://localhost:3001"

async function getLastFiveLeads() {
    const response = await fetch(API_URL_BASE.concat('/lead/last-five'))
    const data = await response.json() as LeadHistoryInterface[]
    return {data, statusCode: response.status}
}
export const Historic = Object.assign({}, {
    list: getLastFiveLeads
})