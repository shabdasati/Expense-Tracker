const express= require('express');
const cors = require('cors');
require("dotenv").config();
const path = require("path");
const authRoutes= require("./routes/authRoutes");
const incomeRoutes = require('./routes/incomeRoutes');
const expenseRoutes = require('./routes/expenseRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const app = express();
//database connection
require("./config/database").DB_Connect();

//middlewares
app.use(cors({
    origin:process.env.CLIENT_URL||"*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));



//parse JSON bodies
app.use(express.json());
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/income", incomeRoutes);
app.use("/api/v1/expense",expenseRoutes);
app.use("/api/v1/dashboard",dashboardRoutes);

// server uploads folder
app.use("/uploads",express.static(path.join(__dirname,"uploads")));

const PORT = process.env.PORT||3000;

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})

// app.get("/",((req,res)=>{
//     res.send("hello world");
// }));