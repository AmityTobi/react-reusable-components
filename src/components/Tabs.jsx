import { useState } from "react";

export default function Tabs({ buttons, children }) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="tabs">
      {/* Buttons */}
      <div className="tab-buttons">
        {buttons.map((btn, index) => (
          <button
            key={btn}
            className={index === activeTab ? "tab active" : "tab"}
            onClick={() => setActiveTab(index)}
          >
            {btn}
          </button>
        ))}
      </div>

      {/* Active Content */}
      <div className="tab-content">{children[activeTab]}</div>
    </div>
  );
}
