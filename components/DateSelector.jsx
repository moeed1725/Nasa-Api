import React from "react";

 function DateSelector({ date, setDate, onFetch }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onFetch(date);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4 justify-content-center align-items-center text-center">
      <input type="date" value={date} 
      onChange={(e) => setDate(e.target.value)} className="align-items-center justify-content-center border rounded-lg p-2"
      />
      <button
        type="submit"
        className=" px-4 py-2 rounded-lg"
      >
        Fetch
      </button>
    </form>
  );
}
export default DateSelector;