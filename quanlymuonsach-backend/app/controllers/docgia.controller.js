const DocGiaService = require("../services/docgia.service");
const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");

exports.create = async (req, res, next) => {
    if (!req.body?.Ten) return next(new ApiError(400, "Tên độc giả không được trống"));
    try {
        const service = new DocGiaService(MongoDB.client);
        const document = await service.create(req.body);
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, "Lỗi khi tạo độc giả"));
    }
};

exports.findAll = async (req, res, next) => {
    try {
        const service = new DocGiaService(MongoDB.client);
        const documents = await service.find(req.query.Ten ? { Ten: new RegExp(req.query.Ten, "i") } : {});
        return res.send(documents);
    } catch (error) {
        return next(new ApiError(500, "Lỗi khi lấy danh sách độc giả"));
    }
};

exports.findOne = async (req, res, next) => {
    try {
        const service = new DocGiaService(MongoDB.client);
        const document = await service.findById(req.params.id);
        if (!document) return next(new ApiError(404, "Không tìm thấy độc giả"));
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, "Lỗi truy xuất độc giả"));
    }
};

exports.update = async (req, res, next) => {
    try {
        const service = new DocGiaService(MongoDB.client);
        const document = await service.update(req.params.id, req.body);
        if (!document) return next(new ApiError(404, "Không tìm thấy độc giả"));
        return res.send({ message: "Cập nhật thành công" });
    } catch (error) {
        return next(new ApiError(500, "Lỗi cập nhật độc giả"));
    }
};

exports.delete = async (req, res, next) => {
    try {
        const service = new DocGiaService(MongoDB.client);
        const document = await service.delete(req.params.id);
        if (!document) return next(new ApiError(404, "Không tìm thấy độc giả"));
        return res.send({ message: "Xóa thành công" });
    } catch (error) {
        return next(new ApiError(500, "Lỗi xóa độc giả"));
    }
};