const { ObjectId } = require("mongodb");

class NhaXuatBanService {
    constructor(client) {
        this.NXB = client.db().collection("nhaxuatban");
    }

    extractNXBData(payload) {
        const nxb = {
            MaNXB: payload.MaNXB,
            TenNXB: payload.TenNXB,
            DiaChi: payload.DiaChi,
        };
        Object.keys(nxb).forEach(key => nxb[key] === undefined && delete nxb[key]);
        return nxb;
    }

    async create(payload) {
        const nxb = this.extractNXBData(payload);
        return await this.NXB.findOneAndUpdate(
            { MaNXB: nxb.MaNXB },
            { $set: nxb },
            { returnDocument: "after", upsert: true }
        );
    }

    async find(filter) {
        const cursor = await this.NXB.find(filter);
        return await cursor.toArray();
    }

    async findById(id) {
        // Sửa từ DocGia thành NXB nè bà
        return await this.NXB.findOne({ _id: ObjectId.isValid(id) ? new ObjectId(id) : null });
    }

    async update(id, payload) {
        const filter = { _id: ObjectId.isValid(id) ? new ObjectId(id) : null };
        const update = this.extractNXBData(payload); 
        return await this.NXB.findOneAndUpdate(
            filter, // Sửa từ DocGia thành NXB
            { $set: update },
            { returnDocument: "after" }
        );
    }

    async delete(id) {
       
        return await this.NXB.findOneAndDelete({ _id: ObjectId.isValid(id) ? new ObjectId(id) : null });
    }
}
module.exports = NhaXuatBanService;