const SachService = require("../services/sach.service");
const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");

// Tạo và lưu một cuốn sách mới
exports.create = async (req, res, next) => {
    if (!req.body?.TenSach) {
        return next(new ApiError(400, "Tên sách không được để trống"));
    }
    try {
        const sachService = new SachService(MongoDB.client);
        const document = await sachService.create(req.body);
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, "Đã xảy ra lỗi khi tạo sách"));
    }
};

// Truy xuất tất cả các cuốn sách từ CSDL
exports.findAll = async (req, res, next) => {
    let documents = [];
    try {
        const sachService = new SachService(MongoDB.client);
        const { TenSach } = req.query;
        if (TenSach) {
            documents = await sachService.findByName(TenSach);
        } else {
            documents = await sachService.find({});
        }
    } catch (error) {
        return next(new ApiError(500, "Đã xảy ra lỗi khi lấy danh sách sách"));
    }
    return res.send(documents);
};

// Tìm một cuốn sách bằng ID
exports.findOne = async (req, res, next) => {
    try {
        const sachService = new SachService(MongoDB.client);
        const document = await sachService.findById(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Không tìm thấy sách"));
        }
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, `Lỗi khi lấy sách với id=${req.params.id}`));
    }
};

// Cập nhật thông tin sách bằng ID
exports.update = async (req, res, next) => {
    if (Object.keys(req.body).length === 0) {
        return next(new ApiError(400, "Dữ liệu cập nhật không được để trống"));
    }
    try {
        const sachService = new SachService(MongoDB.client);
        const document = await sachService.update(req.params.id, req.body);
        if (!document) {
            return next(new ApiError(404, "Không tìm thấy sách để cập nhật"));
        }
        return res.send({ message: "Sách đã được cập nhật thành công" });
    } catch (error) {
        return next(new ApiError(500, `Lỗi khi cập nhật sách với id=${req.params.id}`));
    }
};

// Xóa một cuốn sách bằng ID
// File: app/controllers/sach.controller.js (BACKEND)

exports.delete = async (req, res, next) => {
    try {
        const sachService = new SachService(MongoDB.client);
        const document = await sachService.delete(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Không tìm thấy sách"));
        }
        return res.send({ message: "Sách đã được xóa thành công" });
    } catch (error) {
        // SỬA DÒNG NÀY ĐỂ HIỆN ĐÚNG LỖI TỪ SERVICE
        return next(new ApiError(error.statusCode || 500, error.message || "Lỗi khi xóa sách"));
    }
};

// Xóa tất cả các cuốn sách
exports.deleteAll = async (_req, res, next) => {
    try {
        const sachService = new SachService(MongoDB.client);
        const deletedCount = await sachService.deleteAll();
        return res.send({ message: `${deletedCount} cuốn sách đã được xóa thành công` });
    } catch (error) {
        return next(new ApiError(500, "Đã xảy ra lỗi khi xóa tất cả sách"));
    }
};