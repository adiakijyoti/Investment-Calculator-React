import React, { useState } from "react";

const UserInput = ({ userInput, onInputChange }) => {
  console.log(userInput);
  return (
    <section id="user-input">
      <form>
        <div className="input-group">
          <p>
            <label htmlFor="initialInvestment">Initial Investment ($)</label>
            <input
              type="number"
              value={userInput.initialInvestment}
              required
              onChange={(e) =>
                onInputChange("initialInvestment", e.target.value)
              }
            />
          </p>
        </div>

        <div className="input-group">
          <p>
            <label htmlFor="annualInvestment">Annual Investment ($)</label>
            <input
              type="number"
              value={userInput.annualInvestment}
              required
              onChange={(e) =>
                onInputChange("annualInvestment", e.target.value)
              }
            />
          </p>
        </div>

        <div className="input-group">
          <p>
            <label htmlFor="expectedReturn">Expected Return (%)</label>
            <input
              type="number"
              value={userInput.expectedReturn}
              required
              onChange={(e) => onInputChange("expectedReturn", e.target.value)}
            />
          </p>
        </div>

        <div className="input-group">
          <p>
            <label htmlFor="duration">Duration (years)</label>
            <input
              type="number"
              value={userInput.duration}
              required
              onChange={(e) => onInputChange("duration", e.target.value)}
            />
          </p>
        </div>
      </form>
    </section>
  );
};

export default UserInput;
