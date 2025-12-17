const app = require("./index");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");
app.use(cors());

// Load environment variables from SRI/config.env regardless of CWD
dotenv.config({ path: require("path").join(__dirname, "config.env") });

mongoose
    .connect(process.env.DB_URL)
    .then(() => {
        console.log("DB connected successfully");
    })
    .catch((err) => {
        console.error("DB connection failed:", err.message);
    });

const PORT = process.env.PORT_NO || 3000;
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
