import React from "react";

 function Upload({ setUploadedImage }) {
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="">
     
     
    </div>
  );
}
export default Upload;