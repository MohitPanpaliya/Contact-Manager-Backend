const express = require("express");
const errorHandler = require("./middleware/errorHandler");
const dotenv = require("dotenv").config();
const app = express();
const connectDb = require("./config/dbConnection");
const validateToken = require("./middleware/validateTokenHandler");
// connectDb();
const port = process.env.PORT || 5000;
app.use(express.json());

app.use("/api/contacts", require("./routes/contactRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use(errorHandler);

// app.use("/api/contacts", require("./routes/contactRoutes"));
// app.listen(port, () =>{
//     console.log(`Server running on port ${port}`);
// });
const startServer = async () => {
  try {
    await connectDb(); // ✅ now we wait until DB is connected
    app.listen(port, () => {
      console.log(`🚀 Server running on port ${port}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();