import React from "react";
import "./Loader.css"; // we'll keep CSS separate

const Loader: React.FC = () => {
  return (
    <div id="page">
      <div id="container">
        <div id="ring"></div>
        <div id="ring"></div>
        <div id="ring"></div>
        <div id="ring"></div>
        {/* <div id="h3">Almost There</div> */}
      </div>
    </div>
  );
};

export default Loader;
