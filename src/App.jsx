

import React, { useState, useEffect } from "react";
import axios from "axios";
import DateSelector from "../components/DateSelector";
import ApodDisplay from "../components/ApodDisplay";
import Upload from "../components/Upload";

const NASA_API_KEY = "WUvoW66XpCbAgvkLZvDfn5h3sM59SVb5XlFgVcMA";
const BASE_URL = "https://api.nasa.gov/planetary/apod";

export default function ApodViewer() {
  const [apod, setApod] = useState(null);
  const [date, setDate] = useState("");
  const [error, setError] = useState(null);
  const [uploadedImage, setUploadedImage] = useState(null); 

const fetchApod = (selectedDate = "") => {
  setError(null);

  axios
    .get(BASE_URL, {
      params: {
        api_key: NASA_API_KEY,
        date: selectedDate || undefined,
      },
    })
    .then((response) => {
      setApod(response.data);
    })
    .catch((err) => {
      console.error("Error fetching APOD:", err);
      setError("Could not fetch APOD. Please try again later.");
    });
};


  useEffect(() => {
    fetchApod();
  }, []);

  return (
    
    <div className="container  p-4 bg-white rounded-3 p-3">
    
    <div className="text-center justify-content-center align-items-center">
      <h1 className="text-2xl font-bold mb-5 text-center justify-content-center align-items-center">
        NASA Astronomy Picture of the Day
      </h1>
</div>
      <DateSelector date={date} setDate={setDate} onFetch={fetchApod} />

      {error && <p className="text-center text-red-500">{error}</p>}

      {apod && !uploadedImage && <ApodDisplay apod={apod} />}

      {uploadedImage && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">Your Uploaded Image</h2>
          <img
            src={uploadedImage}
            alt="Uploaded Preview"
            className="rounded-xl shadow-md max-w-full h-auto"
          />
        </div>
      )}

      <Upload setUploadedImage={setUploadedImage} />
    </div>
  );
}
