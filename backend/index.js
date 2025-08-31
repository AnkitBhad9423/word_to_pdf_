const express = require("express");
const cors = require("cors");
const multer = require("multer");
const docxConverter = require("docx-pdf");
const path = require("path");

const app = express();
app.use(cors());
const PORT = 3001;

//setting up the file storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage: storage });
app.post("/convertFile", upload.single("file_name"), (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }
    //defining output file path
    let outPath = path.join(__dirname, "files", `${req.file.originalname}.pdf`);
    docxConverter(req.file.path, outPath, (err, result) => {
      if (err) {
        console.log("some issue while converting");
        console.log(err);
        return res.status(500).json({
          message: "Error converting docx to pdf",
        });
      }
      res.download(outPath, () => {
        console.log("file downloaded");
      });
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening at port ${PORT}`);
});
