import { LeadsByStatusInterface } from "@/dto"

const API_URL_BASE = "http://localhost:3001"

//list status
async function listStatus() {
}

//create status
async function createStatus() {}

//count leads by status
async function countLeadsByStatus() {
    const response = await fetch(API_URL_BASE.concat('/lead/leads-by-status'))
    const data = await response.json() as LeadsByStatusInterface[];
    return {data, statusCode: response.status}
}


const Status = Object.assign({}, {
    list: listStatus,
    create: createStatus,
    countLeadsByStatus: countLeadsByStatus
})

export default Status