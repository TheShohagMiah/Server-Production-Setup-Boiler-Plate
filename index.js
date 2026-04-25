import app from "./src/app.js";
import connectDB from "./src/config/dbConnection.js";

const port = process.env.PORT || 5000;
connectDB();
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
