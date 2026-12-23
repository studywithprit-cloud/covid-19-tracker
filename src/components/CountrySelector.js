import React from "react";

function CountrySelector() {
  // Dummy select for demo
  return (
    <div>
      <h2>Select Country</h2>
      <select>
        <option value="global">Global</option>
        <option value="india">India</option>
        <option value="usa">USA</option>
      </select>
    </div>
  );
}

export default CountrySelector;