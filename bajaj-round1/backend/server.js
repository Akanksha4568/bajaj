const express = require("express");
const cors = require("cors");

const processData = require("./utils/processData");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/bfhl", (req, res) => {

    const data = req.body.data || [];

    const result = processData(data);

    res.json({
        user_id: "akanksha_30102005",
        email_id: "akanksha0015.be23@chitkara.edu.in",
        college_roll_number: "2310990015",
        ...result
    });

});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});