import React from "react";

const Toggles_Btns = ({ toggle, setToggle }) => {
  const btns = ["All", "Pending", "Submitted", "Reviewed"];
  //   console.log(toggle);

  return (
    <div>
      <div className=" flex justify-center md:justify-end">
        <div className=" my-4">
          {btns.map((btn, index) => {
            return (
              <button
                key={index}
                onClick={() => setToggle(btn)}
                className={` toggle-btn  ${
                  toggle == btn && "!bg-purple-500 !text-white"
                } ${index == 0 && " rounded-l-md"} ${
                  index == btns.length - 1 && "rounded-r-md"
                } `}
              >
                {btn}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Toggles_Btns;
