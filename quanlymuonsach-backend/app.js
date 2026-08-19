const express = require("express");
const cors = require("cors");
const ApiError = require("./app/api-error");

const app = express();

const sachRouter = require("./app/routes/sach.route");
const docGiaRouter = require("./app/routes/docgia.route");
const nxbRouter = require("./app/routes/nhaxuatban.route");
const muonsachRouter = require("./app/routes/muonsach.route");
const nhanVienRouter = require("./app/routes/nhanvien.route");
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Welcome to Library Management application." });
});

app.use("/api/sach", sachRouter);
app.use("/api/docgia", docGiaRouter);
app.use("/api/nxb", nxbRouter);
app.use("/api/muonsach", muonsachRouter);
app.use("/api/nhanvien", nhanVienRouter);
// Xử lý lỗi 404
app.use((req, res, next) => {
    return next(new ApiError(404, "Resource not found"));
});

// Xử lý lỗi tập trung
app.use((err, req, res, next) => {
    return res.status(err.statusCode || 500).json({
        message: err.message || "Internal Server Error",
    });
});

module.exports = app;