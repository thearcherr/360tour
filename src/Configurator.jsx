import { HexColorPicker } from "react-colorful";
import useSelector from "./store/useSelector";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function Configurator() {
  const backrestColor = useSelector((state) => state.backrestColor);
  const setBackrestColor = useSelector((state) => state.setBackrestColor);

  const setLegColor = useSelector((state) => state.setLegColor);

    const selector = useSelector((state) => state.selector);
    
  const currentLocation = useSelector((state) => state.currentLocation);

  function handleRoughness(e) {
    if (e && e.target) {
      setRoughness(Number(e.target.value) / 100);
    }
  }

  function handleMetalness(e) {
    if (e && e.target) {
      setMetalness(Number(e.target.value) / 100);
    }
  }

  return (
    <AnimatePresence>
      {selector && currentLocation === "studio" && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 30,
            duration: 0.5,
          }}
          className="absolute right-0 top-0 min-h-screen w-1/4 bg-white z-50"
        >
          <p className="mt-4 p-2 mx-1 font-thin text-2xl">Backrest</p>
          <HexColorPicker
            className="p-4 mx-4"
            color={backrestColor}
            onChange={setBackrestColor}
          />
          <Accordion title="Legs">
            <div className="flex flex-row gap-4">
              <ColorBox color="#8B4513" setColor={setLegColor} />
              <ColorBox color="#C0C0C0" setColor={setLegColor} />
              <ColorBox color="#000000" setColor={setLegColor} />
              <ColorBox color="#CCCC00" setColor={setLegColor} />
              <ColorBox color="#003366" setColor={setLegColor} />
            </div>
          </Accordion>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Accordion({ title, children }) {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen(!open);
  };

  return (
    <div className={`z-50`}>
      <div
        className={`p-4 border-b border-gray-200 flex justify-between items-center cursor-pointer`}
        onClick={handleClick}
      >
        <p className="font-thin text-2xl">{title}</p>
        <span className="text-3xl select-none">{open ? "-" : "+"}</span>
      </div>
      {open && <div className="p-4 border-b border-gray-200">{children}</div>}
    </div>
  );
}

export function ConfigureOption() {
  const selector = useSelector((state) => state.selector);
  const setSelector = useSelector((state) => state.setSelector);

  const currentLocation = useSelector((state) => state.currentLocation);

  return (
    currentLocation === "studio" && (
      <div className="absolute bottom-0 left-0 m-4 p-4 bg-transparent z-50">
        <button
          onClick={() => setSelector(!selector)}
          className="bg-transparent text-white px-4 py-2 rounded-full border border-white font-thin hover:scale-105 transition-transform"
        >
          Configure
        </button>
      </div>
    )
  );
}

function ColorBox({ color, setColor }) {
  const [clicked, setClicked] = useState(false);

  function handleClick() {
    setClicked(!clicked);
    setColor(color);
  }

  return (
    <div
      style={{ backgroundColor: color }}
      onClick={handleClick}
      className={`w-8 h-8 bg-gray-200 rounded-full cursor-pointer hover:scale-105 transition-transform`}
    ></div>
  );
}
