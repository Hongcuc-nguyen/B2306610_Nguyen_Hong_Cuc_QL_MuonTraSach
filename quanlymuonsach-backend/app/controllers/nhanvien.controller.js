const NhanVienService = require("../services/nhanvien.service");
const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");

exports.create = async (req, res, next) => {
    // Kiểm tra đúng cái tên HoTenNV
    if (!req.body?.HoTenNV) {
        return next(new ApiError(400, "Họ tên nhân viên không được để trống"));
    }
    try {
        const service = new NhanVienService(MongoDB.client);
        const document = await service.create(req.body);
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, "Có lỗi xảy ra khi tạo nhân viên"));
    }
};

exports.findAll = async (req, res, next) => {
    try {
        const service = new NhanVienService(MongoDB.client);
        const documents = await service.find({});
        return res.send(documents);
    } catch (error) { return next(new ApiError(500, "Lỗi lấy danh sách")); }
};

exports.update = async (req, res, next) => {
    try {
        const service = new NhanVienService(MongoDB.client);
        const document = await service.update(req.params.id, req.body);
        return res.send({ message: "Cập nhật thành công" });
    } catch (error) { return next(new ApiError(500, "Lỗi cập nhật")); }
};

exports.delete = async (req, res, next) => {
    try {
        const service = new NhanVienService(MongoDB.client);
        await service.delete(req.params.id);
        return res.send({ message: "Xóa thành công" });
    } catch (error) { return next(new ApiError(500, "Lỗi xóa")); }
};