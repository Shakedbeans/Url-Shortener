"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const index_1 = require("./models/index");
const urlRoutes_1 = __importDefault(require("./routes/urlRoutes"));
const app = (0, express_1.default)();
// Middleware
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Routes
app.use('/api/url', urlRoutes_1.default);
// Home route
app.get('/', (req, res) => {
    res.json({ message: 'URL Shortener API' });
});
// Sync database and start server
const PORT = process.env.PORT || 3000;
index_1.sequelize.sync({ force: false })
    .then(() => {
    console.log('✅ Database connected');
    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
})
    .catch(error => {
    console.error('❌ Database connection failed:', error);
});
exports.default = app;
