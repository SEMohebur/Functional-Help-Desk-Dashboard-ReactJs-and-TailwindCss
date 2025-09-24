import React from "react";

const Card = ({ issu, data, setData }) => {
  const handleClick = () => {
    const currentData = data.find((item) => item.ticketId == issu.ticketId);
    // console.log(currentData);
    if (currentData.status == "Pending") {
      currentData.status = "Submitted";
    } else if (currentData.status == "Submitted") {
      currentData.status = "Reviewed";
    }

    const rominingData = data.filter((item) => item.ticketId !== issu.ticketId);

    setData([currentData, ...rominingData]);
  };
  return (
    <div
      onClick={handleClick}
      className=" shadow rounded-md p-4 cursor-pointer hover:shadow-2xl duration-300"
    >
      <img
        className=" h-15 rounded-full"
        src={issu.userImg}
        alt={issu.requestedBy}
      />
      <h1 className=" font-bold text-xl text-gray-700">{issu.requestedBy}</h1>

      <div className=" flex items-center justify-between">
        <div className=" font-semibold text-gray-500">{issu.subject}</div>
        <div className=" flex gap-2">
          <span
            className={` p-1 rounded-md font-thin text-sm ${
              issu.priority == "High"
                ? "text-red-400 bg-red-200"
                : issu.priority == "Medium"
                ? "text-amber-700 bg-yellow-200"
                : "text-green-700 bg-green-200"
            }`}
          >
            {issu.priority}
          </span>{" "}
          <span
            className={` p-1 rounded-md font-thin text-sm ${
              issu.status == "Pending"
                ? "text-red-400 bg-red-200"
                : issu.status == "Submitted"
                ? "text-amber-700 bg-yellow-200"
                : "text-green-700 bg-green-200"
            }`}
          >
            {issu.status}
          </span>
        </div>
      </div>

      <div className=" font-thin text-gray-500">{issu.description}</div>
    </div>
  );
};

export default Card;
