import type { CreateLeadDto, Lead as LeadInterface } from "@/dto"

const API_URL_BASE = "http://localhost:3001"

export enum LeadTagsEnum {
    LIST = 'lead:list'
}

//list leads
async function listLeads(
    perPage: number = 5, 
    page: number = 1, 
    search: string | undefined = undefined, 
    status: string | undefined = undefined
) {
    console.log(perPage)
    const response = await fetch(API_URL_BASE.concat(
        '/lead/list', 
        `?perPage=${perPage}&page=${page}`, 
        search ? `&search=${search}` : "", 
        status ? `&status=${status}` : ""), {
        next: {
            tags: [LeadTagsEnum.LIST]
        }
    })
    const data = await response.json()
    return data as {page: number, total: number, data: LeadInterface[]}
}
//create lead
async function createLead(lead: CreateLeadDto) {
     const response = await fetch(API_URL_BASE.concat('/lead/create'), {
        method: 'POST',
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(lead),
        next: {
            tags: [LeadTagsEnum.LIST]
        }
    })
    const data = await response.json()

    if (response.status !== 201) {
        return {data, statusCode: response.status}
    }
    return {data, statusCode: response.status}
 }
//start chatting lead
async function startChatting(uuid: string) { 
    const response = await fetch(API_URL_BASE.concat('/lead/chat/', uuid), {
        method: 'PATCH',
        headers: {
            'content-type': 'application/json'
        },
        next: {
            tags: [LeadTagsEnum.LIST],
        }
    })
    const data = await response.json()
    
    return {data, statusCode: response.status}

}
//change lead status
async function changeLeadStatus() { }


const Lead = Object.assign({}, {
    list: listLeads,
    create: createLead,
    startChat: startChatting,
    changeStatus: changeLeadStatus,
})

export default Lead;