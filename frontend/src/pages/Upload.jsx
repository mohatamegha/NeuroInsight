import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import { FiUpload } from "react-icons/fi";
import axios from "axios";

function Upload() {
  const navigate = useNavigate();
  const fileRef = useRef();

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(null);
  const [result, setResult] = useState(false);
  const [error, setError] = useState(null);

  const handleClick = () => {
    fileRef.current.click();
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please upload a file!");
      return;
    }

    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const res = await axios.post(
        "http://127.0.0.1:5000/predict",
        formData
      );

      setResult(res.data);
      console.log(res.data);
      localStorage.setItem("result", JSON.stringify(res.data));

      navigate("/result", { state: result.data });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    setError(null);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-50 flex flex-col items-center px-6 pt-10">

      {/* BACK BUTTON */}
      <div className="w-full max-w-3xl">
        <button
          onClick={() => navigate("/")}
          className="text-gray-600 text-sm mb-6 hover:bg-gray-200 px-4 py-2 rounded-lg transition"
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* TITLE */}
      <h1 className="text-2xl font-bold text-gray-800">
        Upload MRI Scan
      </h1>

      <p className="text-gray-500 mt-2 text-center">
        Upload a brain MRI scan to assess dementia risk factors.
      </p>

      {/* UPLOAD BOX */}
      <div
        onClick={handleClick}
        className="mt-8 w-full max-w-3xl h-64 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center cursor-pointer hover:bg-gray-100 transition overflow-hidden"
      >
        {!file ? (
          // 👉 DEFAULT STATE
          <div className="flex flex-col items-center">
            <div className="bg-blue-100 p-4 rounded-full mb-4">
              <FiUpload className="text-blue-600 text-2xl" />
            </div>

            <h2 className="font-semibold text-gray-700">
              Drop your MRI scan here
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              or click to browse files
            </p>

            <p className="text-xs text-gray-400 mt-2">
              Supports JPEG, PNG formats
            </p>
          </div>
        ) : (
          // 👉 PREVIEW STATE
          <img
            src={URL.createObjectURL(file)}
            alt="preview"
            className="w-full h-full object-contain"
          />
        )}

        <input
          type="file"
          ref={fileRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/png, image/jpeg"
        />
      </div>

      {/* FILE PREVIEW */}
      {file && (
        <div className="mt-6 text-sm text-gray-600">
          Selected: {file.name}
        </div>
      )}
      <button
        onClick={handleUpload}
        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
      >
        {loading ? "Analyzing..." : "Analyze Scan"}
      </button>
      {error && (
        <div className="mt-4 text-red-600 text-center">
          {error}
        </div>
      )}
      {result && (
        <div className="mt-6 text-center">
          <h2 className="text-lg font-semibold">
            Prediction: {result.prediction}
          </h2>

          <p className="text-gray-600">
            Confidence: {(result.confidence * 100).toFixed(2)}%
          </p>
        </div>
      )}

      {/* FOOTER */}
      <div className="mt-10 text-center text-gray-400 text-xs mb-5">
        © 2024 NeuroInsight. For educational purposes only.
        <br />
        Not a substitute for professional medical advice, diagnosis, or treatment.
      </div>
    </div>
  );
}

export default Upload;