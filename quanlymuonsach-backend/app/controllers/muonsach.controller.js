const MuonSachService = require("../services/muonsach.service");
const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");

exports.create = async (req, res, next) => {
    if (!req.body.MaDocGia || !req.body.MaSach) return next(new ApiError(400, "Thiếu mã độc giả hoặc mã sách"));
    try {
        const service = new MuonSachService(MongoDB.client);
        const result = await service.create(req.body);
        return res.send(result);
    } catch (error) { return next(new ApiError(500, "Lỗi khi ghi nhận mượn sách")); }
};

exports.findAll = async (req, res, next) => {
    try {
        const service = new MuonSachService(MongoDB.client);
        const documents = await service.find({});
        return res.send(documents);
    } catch (error) { return next(new ApiError(500, "Lỗi lấy danh sách mượn")); }
};

exports.update = async (req, res, next) => {
    try {
        const service = new MuonSachService(MongoDB.client);
        // Nhớ có req.body ở sau id nhe bà
        await service.updateReturn(req.params.id, req.body); 
        return res.send({ message: "Thành công" });
    } catch (error) { return next(new ApiError(500, "Lỗi")); }
};
exports.renew = async (req, res, next) => {
    try {
        const service = new MuonSachService(MongoDB.client);
        // Nhớ truyền req.body để nó lấy cái ngày mới bà gửi lên nhe
        const result = await service.renew(req.params.id, req.body);
        if (!result) return next(new ApiError(404, "Không tìm thấy phiếu mượn"));
        return res.send({ message: "Gia hạn thành công" });
    } catch (error) {
        return next(new ApiError(500, "Lỗi khi gia hạn"));
    }
};