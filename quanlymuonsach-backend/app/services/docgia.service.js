const { ObjectId } = require("mongodb");

class DocGiaService {
    constructor(client) {
        this.DocGia = client.db().collection("docgia");
    }

    extractDocGiaData(payload) {
        const docgia = {
            MaDocGia: payload.MaDocGia,
            HoLot: payload.HoLot,
            Ten: payload.Ten,
            NgaySinh: payload.NgaySinh,
            Phai: payload.Phai,
            DiaChi: payload.DiaChi,
            DienThoai: payload.DienThoai,
        };
        Object.keys(docgia).forEach(key => docgia[key] === undefined && delete docgia[key]);
        return docgia;
    }

    async create(payload) {
        const docgia = this.extractDocGiaData(payload);
        return await this.DocGia.findOneAndUpdate(
            { MaDocGia: docgia.MaDocGia },
            { $set: docgia },
            { returnDocument: "after", upsert: true }
        );
    }

    async find(filter) {
        const cursor = await this.DocGia.find(filter);
        return await cursor.toArray();
    }

    async findById(id) {
        return await this.DocGia.findOne({ _id: ObjectId.isValid(id) ? new ObjectId(id) : null });
    }

    async update(id, payload) {
        const update = this.extractDocGiaData(payload);
        return await this.DocGia.findOneAndUpdate(
            { _id: ObjectId.isValid(id) ? new ObjectId(id) : null },
            { $set: update },
            { returnDocument: "after" }
        );
    }

    async delete(id) {
        return await this.DocGia.findOneAndDelete({ _id: ObjectId.isValid(id) ? new ObjectId(id) : null });
    }
}
module.exports = DocGiaService;