import express from "express";
import stringsRouter from "./routes/strings.js";

const app = express();
app.use(express.json());
app.use("/strings", stringsRouter);
app.get("/", (req, res) => res.send("String Analyzer API is live"));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
