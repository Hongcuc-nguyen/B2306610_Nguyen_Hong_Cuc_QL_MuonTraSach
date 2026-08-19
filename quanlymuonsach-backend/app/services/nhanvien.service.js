const { ObjectId } = require("mongodb");

class NhanVienService {
    constructor(client) {
        this.NhanVien = client.db().collection("nhanvien");
    }

    extractData(payload) {
        const nv = {
            MSNV: payload.MSNV,
            HoTenNV: payload.HoTenNV,
            ChucVu: payload.ChucVu,
            DiaChi: payload.DiaChi,
            SoDienThoai: payload.SoDienThoai,
            Password: payload.Password || "123" // Mật khẩu mặc định
        };
        Object.keys(nv).forEach(key => nv[key] === undefined && delete nv[key]);
        return nv;
    }

    async create(payload) {
        const nv = this.extractData(payload);
        return await this.NhanVien.findOneAndUpdate(
            { MSNV: nv.MSNV },
            { $set: nv },
            { returnDocument: "after", upsert: true }
        );
    }

    async find(filter) {
        return await this.NhanVien.find(filter).toArray();
    }

    async update(id, payload) {
        const update = this.extractData(payload);
        delete update._id;
        return await this.NhanVien.findOneAndUpdate(
            { _id: ObjectId.isValid(id) ? new ObjectId(id) : null },
            { $set: update },
            { returnDocument: "after" }
        );
    }

    async delete(id) {
        return await this.NhanVien.findOneAndDelete({ _id: ObjectId.isValid(id) ? new ObjectId(id) : null });
    }
}
module.exports = NhanVienService;