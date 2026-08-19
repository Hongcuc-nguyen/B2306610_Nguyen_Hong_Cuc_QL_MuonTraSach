const { ObjectId } = require("mongodb");

class MuonSachService {
    constructor(client) {
        this.MuonSach = client.db().collection("muonsach");
        this.Sach = client.db().collection("sach"); 
    }

    extractData(payload) {
        const ngayMuon = payload.NgayMuon || new Date().toISOString().split('T')[0];
        const hanTra = payload.HanTra || new Date(new Date(ngayMuon).getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

        return {
            MaDocGia: payload.MaDocGia,
            MaSach: payload.MaSach,
            NgayMuon: ngayMuon,
            HanTra: hanTra,
            NgayTra: null,
            TinhTrangSach: 'BinhThuong',
            Phat: 0
        };
    }

    // 1. KHI MƯỢN: Ghi nhận xong là trừ ngay 1 cuốn trong kho
   // File: muonsach.service.js (BACKEND)
async create(payload) {
    // 1. Đi tìm cuốn sách đó trước
    const book = await this.Sach.findOne({ MaSach: payload.MaSach });

    // 2. KIỂM TRA: Nếu không tìm thấy hoặc số lượng <= 0
    if (!book || book.SoQuyen <= 0) {
        throw new Error("Hết sách rồi bạn ơi!");
    }

    // 3. Nếu còn sách thì mới chạy tiếp đoạn code cũ
    const data = this.extractData(payload);
    const result = await this.MuonSach.insertOne(data);
    
    await this.Sach.updateOne(
        { MaSach: data.MaSach },
        { $inc: { SoQuyen: -1 } } 
    );
    
    return result;
}

    // 2. KHI TRẢ: Cập nhật xong là cộng lại 1 cuốn vào kho (trừ khi báo Mất sách)
    async updateReturn(id, payload) {
        const record = await this.MuonSach.findOne({ _id: new ObjectId(id) });
        
        const result = await this.MuonSach.findOneAndUpdate(
            { _id: new ObjectId(id) },
            { 
                $set: { 
                    NgayTra: payload.NgayTra,
                    TinhTrangSach: payload.TinhTrangSach,
                    Phat: payload.Phat 
                } 
            },
            { returnDocument: "after" }
        );

        // NẾU KHÔNG PHẢI LÀ MẤT SÁCH THÌ CỘNG LẠI 1 VÀO KHO
        if (payload.TinhTrangSach !== 'Mat') {
            await this.Sach.updateOne(
                { MaSach: record.MaSach },
                { $inc: { SoQuyen: 1 } }
            );
        }

        return result;
    }

    async renew(id, payload) {
        return await this.MuonSach.findOneAndUpdate(
            { _id: new ObjectId(id) },
            { $set: { HanTra: payload.HanTra } },
            { returnDocument: "after" }
        );
    }

    async find(filter) {
        return await this.MuonSach.find(filter).toArray();
    }
}
module.exports = MuonSachService;