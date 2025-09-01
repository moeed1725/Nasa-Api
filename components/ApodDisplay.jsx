import React from "react";

function ApodDisplay({ apod }) {
  return (
    <div className="container mt-4">
     

      {apod.media_type === "image" ? (
        <div className="row align-items-stretch">
          <div className="col-md-6">
             <h3 className="h4 fw-bold  text-center">{apod.title}</h3>
            <p className="text-muted">{apod.explanation}</p>
            <p className="small text-secondary mt-2">{apod.date}</p>
          </div>
      <div className="col-md-6 d-flex  justify-content-center align-items-center">


            <img
              src={apod.url}
              alt={apod.title}
              width={350}
              height={350}
              className="img-fluid rounded shadow mb-4"
            />
          </div>
        </div>
      ) : (
        <div className="row">
          <div className="col-md-12">
            <div className="ratio ratio-16x9">
              <iframe
                src={apod.url}
                title={apod.title}
                allowFullScreen
              />
            </div>
            <p className="text-muted mt-3">{apod.explanation}</p>
            <p className="small text-secondary">{apod.date}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default ApodDisplay;
