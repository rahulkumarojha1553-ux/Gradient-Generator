import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";

const App = () => {
  const [num, setNum] = useState(12);
  const [type, setType] = useState("linear");  // FIXED
  const [Gradients, setGradients] = useState([]);

  const getHexColorCode = () => {
    const rgb = 255 * 255 * 255;
    const random = Math.random() * rgb;
    const int = Math.floor(random);
    const hexCode = int.toString(16);
    const colorHex = hexCode.padStart(6, "0");
    return `#${colorHex}`;
  };

  const generateGradients = () => {
    const colors = [];

    for (let i = 0; i < num; i++) {
      const color1 = getHexColorCode();
      const color2 = getHexColorCode();
      const degree = Math.floor(Math.random() * 360);
      const degreeString = `${degree}deg`;

      const gradient =
        type === "radial"
          ? `radial-gradient(circle, ${color1}, ${color2})`
          : `linear-gradient(${degreeString}, ${color1}, ${color2})`;

      colors.push({
        gradient: gradient,
        css: `background: ${gradient};`,
      });
    }

    setGradients(colors);
  };

  const onCopy = (css) => {
    navigator.clipboard.writeText(css);
    toast.success("CSS Copied to Clipboard!", {
      position: "top-right",
    });
  };

  useEffect(() => {
    generateGradients();
  }, [num, type]);

  return (
    <div className="min-h-screen bg-gray-100 py-12 ">
      <div className="w-9/12 mx-auto space-y-8 ">
        <div
          className="flex justify-between p-4 mb-4 rounded-xl"
          style={{
            background: getHexColorCode(),
          }}
        >
          <h1 className="text-3xl font-bold">🎨 Gradient Generator</h1>

          <div className="flex gap-4 my-4">
            <input
              type="number"
              value={num}
              className="border border-slate-100 bg-white rounded-lg w-[100px] p-2 my-2"
              placeholder="12"
              onChange={(e) => setNum(Number(e.target.value))}
            />

            <select
              value={type}
              className="border border-slate-100 bg-white rounded-lg w-[100px] p-2 my-2"
              onChange={(e) => setType(e.target.value)}
            >
              <option value="linear">Linear</option>
              <option value="radial">Radial</option>
            </select>

            <button
              className="px-10 py-2 rounded-2xl bg-rose-500 font-medium"
              onClick={generateGradients}
            >
              Generate
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {Gradients.map((item, index) => (
          <div
            key={index}
            className="h-[180px] rounded-xl relative"
            style={{
              background: item.gradient,
            }}
          >
            <button
              onClick={() => onCopy(item.css)}
              className="bg-black/50 hover:bg-black text-white rounded absolute bottom-3 right-3 text-[10px] py-1 px-2"
            >
              Copy
            </button>
          </div>
        ))}
      </div>

      <ToastContainer />
    </div>
  );
};

export default App;
