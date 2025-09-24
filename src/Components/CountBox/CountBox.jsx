import React from "react";

const CountBox = ({ data }) => {
  // console.log(data);

  const pendingData = data.filter((element) => element.status == "Pending");
  const submittedData = data.filter((element) => element.status == "Submitted");
  const reviewedData = data.filter((elemnt) => elemnt.status == "Reviewed");

  return (
    <div className=" grid grid-cols-3 gap-2 py-10">
      {/* boxes */}
      <div className=" p-10 bg-gray-500 flex justify-center items-center text-center rounded-md">
        <div>
          <h1 className=" font-bold text-xl text-white">Pending</h1>
          <span className=" text-white font-bold">{pendingData.length}</span>
        </div>
      </div>

      <div className=" p-10 bg-purple-400 flex justify-center items-center text-center rounded-md">
        <div>
          <h1 className=" font-bold text-xl text-white">Submited</h1>
          <span className=" text-white font-bold">{submittedData.length}</span>
        </div>
      </div>

      <div className=" p-10 bg-sky-400 flex justify-center items-center text-center rounded-md">
        <div>
          <h1 className=" font-bold text-xl text-white">Reviewed</h1>
          <span className=" text-white font-bold">{reviewedData.length}</span>
        </div>
      </div>
    </div>
  );
};

export default CountBox;
