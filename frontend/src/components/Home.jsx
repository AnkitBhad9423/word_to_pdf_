import React from "react";
import { useState } from "react";
import axios from "axios";
function Home() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [convert, setConvert] = useState("");
  const [downloadError, setDownloadError] = useState("");
  const handleFileChange = (e) => {
    // console.log(e.target.files[0]);
    setSelectedFile(e.target.files[0]);
    // console.log(selectedFile);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setConvert("Please select a file.");
      return;
    }
    const formData = new FormData();
    formData.append("file_name", selectedFile);
    try {
      const response = await axios.post(
        "http://localhost:3001/convertFile",
        formData,
        {
          responseType: "blob",
        }
      );
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        selectedFile.name.replace(/\.[^/.]+$/, "") + ".pdf"
      );
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      setSelectedFile(null);
      setDownloadError("");
      setConvert("File Converted Sucessfully");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div align="center">
      <div style={{ border: "2px dotted", width: "400px" }}>
        <div>
          <h1>Convert Docs to PDF</h1>
          <p>Easily convert Word document to PDF</p>
        </div>
        <div>
          <input
            type="file"
            accept=".doc, .docx"
            id="fileInput"
            hidden
            onChange={handleFileChange}
          />
          <br />
          <label
            htmlFor="fileInput"
            style={{
              border: "1px solid",
              background: "grey",
              color: "white",
              borderRadius: "5px",
              padding: "4px",
              width: "90px",
              height: "20px",
            }}
          >
            <span> {selectedFile ? selectedFile.name : "Choose File"}</span>
          </label>
          <br />
          <button
            disabled={!selectedFile}
            style={{
              border: "1px solid",
              background: "blue",
              color: "white",
              borderRadius: "5px",
              padding: "4px",
            }}
            onClick={handleSubmit}
          >
            Convert File
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
