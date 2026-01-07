import { useState } from "react";

function ToggleTheme() {
  const [dark, setDark] = useState(false);

  return (
    <div
      style={{
        height: "100vh",
        background: dark ? "#111" : "#fff",
        color: dark ? "#fff" : "#000",
        textAlign: "center",
        paddingTop: "50px",
      }}
    >
      <h2>{dark ? "Dark Mode" : "Light Mode"}</h2>
      <button onClick={() => setDark(!dark)}>Toggle Theme</button>
    </div>
  );
}

export default ToggleTheme;
