"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const express_1 = __importDefault(require("express"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const swagger_1 = require("./config/swagger");
const applicant_1 = __importDefault(require("./routes/applicant"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const companyRoutes_1 = __importDefault(require("./routes/companyRoutes"));
const interviewRoutes_1 = __importDefault(require("./routes/interviewRoutes"));
const publicRoutes_1 = __importDefault(require("./routes/publicRoutes"));
const getURL_1 = require("./utils/getURL");
dotenv_1.default.config();
console.log("[DEBUG] ENV Loaded:", {
    SUPABASE_URL: process.env.SUPABASE_URL,
    SUPABASE_ANON_KEY: ((_a = process.env.SUPABASE_ANON_KEY) === null || _a === void 0 ? void 0 : _a.slice(0, 10)) + "...",
});
const app = (0, express_1.default)();
const origin = (0, getURL_1.getOriginUrl)();
// app.use(cors({ origin: origin, credentials: true }));
app.use(express_1.default.json());
app.use((0, cors_1.default)({
    origin: [
        "https://bluebridgecorporation.vercel.app",
        "http://localhost:8080",
        "http://localhost:3000",
    ],
    credentials: true,
}));
app.get("/", (_req, res) => {
    res.redirect("/api-docs");
});
app.use("/api/auth", authRoutes_1.default);
app.use("/api/applicant", applicant_1.default);
app.use("/api/interview", interviewRoutes_1.default);
app.use("/api/company", companyRoutes_1.default);
app.use("/api/jobs", publicRoutes_1.default);
app.use("/api-docs", swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.swaggerSpec));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
