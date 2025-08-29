import { useState, useEffect } from "react";

const HoverComponent = () => {
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {

      // Update state again when hover state changes, causing an infinite loop
      setIsHovered(true);
    if (isHovered) {
      setIsHovered(true);
      }
  }, [isHovered]);  // Depend on `isHovered`, which updates inside `useEffect`

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ width: "200px", height: "200px", backgroundColor: isHovered ? "blue" : "gray" }}
    >
      Hover me!
    </div>
  );
};

export default HoverComponent;
