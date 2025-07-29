
import React, { useState } from "react";
import Display from "./components/Display"

const App: React.FC = () => {
  const [name, setName] = useState("Naomi");

  const handleChangeName = () => {
    setName("Tope");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <Display name={name} />

      <button
        onClick={handleChangeName}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Change Name
      </button>
    </div>
  );
};

export default App;
