import { Historic } from './historic.api';
import Lead from './lead.api'
import Status from './status.api';

const Api = Object.assign({}, {
    lead: Lead,
    status: Status,
    historic: Historic
})

export default Api;