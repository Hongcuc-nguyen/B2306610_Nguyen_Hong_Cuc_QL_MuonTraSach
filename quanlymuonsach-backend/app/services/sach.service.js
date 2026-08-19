const { ObjectId } = require("mongodb");

class SachService {
    constructor(client) {
        
        this.Sach = client.db().collection("sach");
        this.MuonSach = client.db().collection("muonsach"); 
    }

    // Hàm lọc dữ liệu sạch
    extractSachData(payload) {
        const sach = {
            MaSach: payload.MaSach,
            TenSach: payload.TenSach,
            DonGia: payload.DonGia,
            SoQuyen: payload.SoQuyen,
            NamXuatBan: payload.NamXuatBan,
            MaNXB: payload.MaNXB,
            NguonGocTacGia: payload.NguonGocTacGia,
            HinhAnh: payload.HinhAnh,
            MoTa: payload.MoTa
        };
        Object.keys(sach).forEach(key => sach[key] === undefined && delete sach[key]);
        return sach;
    }

    async create(payload) {
        const sach = this.extractSachData(payload);
        return await this.Sach.findOneAndUpdate(
            { MaSach: sach.MaSach },
            { $set: sach },
            { returnDocument: "after", upsert: true }
        );
    }

    async find(filter) {
        const cursor = await this.Sach.find(filter);
        return await cursor.toArray();
    }

    async findById(id) {
        return await this.Sach.findOne({ _id: ObjectId.isValid(id) ? new ObjectId(id) : null });
    }

    async update(id, payload) {
        const filter = { _id: ObjectId.isValid(id) ? new ObjectId(id) : null };
        const update = this.extractSachData(payload);
        delete update._id; 
        return await this.Sach.findOneAndUpdate(filter, { $set: update }, { returnDocument: "after" });
    }

    // HÀM XÓA 
    async delete(id) {
        // 1. Tìm cuốn sách định xóa
        const book = await this.Sach.findOne({ _id: new ObjectId(id) });
        if (!book) return null;

        // 2. Tra khảo bảng mượn sách xem có ai đang cầm cuốn này mà CHƯA TRẢ không
        const activeBorrow = await this.MuonSach.findOne({ 
            MaSach: book.MaSach, 
            NgayTra: null 
        });

        if (activeBorrow) {
            const error = new Error(`Cuốn này đang có người mượn!`);
            error.statusCode = 400;
            throw error;
        }

        // 3. Nếu kiểm tra xong xuôi không thấy ai mượn thì mới cho xóa
        return await this.Sach.findOneAndDelete({ _id: new ObjectId(id) });
    }

    async deleteAll() {
        const result = await this.Sach.deleteMany({});
        return result.deletedCount;
    }
}

module.exports = SachService;