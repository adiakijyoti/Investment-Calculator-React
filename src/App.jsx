import React, { useState } from "react";
import UserInput from "./components/UserInput";

import Header from "./components/Header";
import OutputData from "./components/OutputData";
import "./index.css";

import { generatepdf } from "./util/generatorreport";

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });

  const userEnterValid = userInput.duration >= 1;

  function handleInputChange(inputIdentifier, newValue) {
    setUserInput((prev) => ({
      ...prev,
      [inputIdentifier]: +newValue,
    }));
  }

  function handleGeneratePDF() {
    if (userEnterValid) {
      generatepdf(userInput);
    } else {
      alert("Please ensure that the Years invested are greater than zero");
    }
  }

  return (
    <>
      <div>
        <Header />
        <UserInput userInput={userInput} onInputChange={handleInputChange} />
        {!userEnterValid && (
          <p className="center">
            Please ensure that the Years invested are greater than zero.
          </p>
        )}
        {userEnterValid && <OutputData inputValue={userInput} />}

        <div className="center">
          <button
            onClick={handleGeneratePDF}
            disabled={!userEnterValid}
            style={{
              backgroundColor: userEnterValid ? "#007bff" : "#6c757d",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "4px",
              cursor: userEnterValid ? "pointer" : "not-allowed",
              fontSize: "16px",
            }}
          >
            Download PDF Report
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
