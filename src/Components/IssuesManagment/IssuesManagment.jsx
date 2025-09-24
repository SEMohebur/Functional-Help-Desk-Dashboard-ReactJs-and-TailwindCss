import React, { use, useState } from "react";
import Toggles_Btns from "../Toggle/Toggles_Btns";
import CountBox from "../CountBox/CountBox";
import Card from "../Card/Card";

const IssuesManagment = ({ fetchPromise }) => {
  const [toggle, setToggle] = useState("All");

  const initialData = use(fetchPromise);
  const [data, setData] = useState(initialData);

  const filterData =
    toggle == "All" ? data : data.filter((item) => item.status == toggle);
  // console.log(toggle, filterData);

  return (
    <div>
      <div className=" container mx-auto ">
        {/* box parent */}
        <CountBox data={data}></CountBox>

        {/* status toggle buttons  */}
        <Toggles_Btns toggle={toggle} setToggle={setToggle}></Toggles_Btns>

        {/* cards */}
        {filterData.length == 0 ? (
          <div className=" flex items-center justify-center my-10">
            <img
              src="https://img.freepik.com/free-vector/hand-drawn-no-data-illustration_23-2150570252.jpg"
              alt=""
            />
          </div>
        ) : (
          <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 my-10">
            {filterData.map((issu, index) => {
              return (
                <Card
                  key={index}
                  issu={issu}
                  data={data}
                  setData={setData}
                ></Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default IssuesManagment;
