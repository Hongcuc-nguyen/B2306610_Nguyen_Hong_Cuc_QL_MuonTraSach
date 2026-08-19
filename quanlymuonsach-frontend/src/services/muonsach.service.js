import createApiClient from "./api.service";

class MuonSachService {
    constructor(baseUrl = "/api/muonsach") {
        this.api = createApiClient(baseUrl);
    }
    async getAll() {
        return (await this.api.get("/")).data;
    }
    async create(data) {
        return (await this.api.post("/", data)).data;
    }
    async updateReturn(id, data = {}) {
        return (await this.api.put(`/${id}`, data)).data;
    }
    async renew(id, data = {}) {
        return (await this.api.put(`/renew/${id}`, data)).data;
    }
}

export default new MuonSachService();