const NhaXuatBanService = require("../services/nhaxuatban.service");
const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");

exports.create = async (req, res, next) => {
    if (!req.body?.TenNXB) return next(new ApiError(400, "Tên NXB không được trống"));
    try {
        const service = new NhaXuatBanService(MongoDB.client);
        const document = await service.create(req.body);
        return res.send(document);
    } catch (error) { return next(new ApiError(500, "Lỗi khi tạo NXB")); }
};

exports.findAll = async (req, res, next) => {
    try {
        const service = new NhaXuatBanService(MongoDB.client);
        const documents = await service.find({});
        return res.send(documents);
    } catch (error) { return next(new ApiError(500, "Lỗi lấy danh sách NXB")); }
};

exports.findOne = async (req, res, next) => {
    try {
        const service = new NhaXuatBanService(MongoDB.client);
        const document = await service.findById(req.params.id);
        if (!document) return next(new ApiError(404, "Không tìm thấy NXB"));
        return res.send(document);
    } catch (error) { return next(new ApiError(500, "Lỗi truy xuất NXB")); }
};

exports.update = async (req, res, next) => {
    try {
        const service = new NhaXuatBanService(MongoDB.client);
        const document = await service.update(req.params.id, req.body);
        if (!document) return next(new ApiError(404, "Không tìm thấy NXB"));
        return res.send({ message: "Cập nhật thành công" });
    } catch (error) { return next(new ApiError(500, "Lỗi cập nhật NXB")); }
};

exports.delete = async (req, res, next) => {
    try {
        const service = new NhaXuatBanService(MongoDB.client);
        const document = await service.delete(req.params.id);
        if (!document) return next(new ApiError(404, "Không tìm thấy NXB"));
        return res.send({ message: "Xóa thành công" });
    } catch (error) { return next(new ApiError(500, "Lỗi xóa NXB")); }
};