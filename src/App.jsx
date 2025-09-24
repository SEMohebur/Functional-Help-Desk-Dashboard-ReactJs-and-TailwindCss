import React, { Suspense } from "react";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import IssuesManagment from "./Components/IssuesManagment/IssuesManagment";

const fetchIssues = async () => {
  const result = await fetch("/data.json");
  return result.json();
};

const App = () => {
  const fetchPromise = fetchIssues();
  return (
    <div className="">
      <Navbar></Navbar>
      {/* mainsection */}
      <Suspense fallback={<p className=" text-center my-36">Loading...</p>}>
        <IssuesManagment fetchPromise={fetchPromise}></IssuesManagment>
      </Suspense>
      {/* mainsection */}
      <Footer></Footer>
    </div>
  );
};

export default App;
