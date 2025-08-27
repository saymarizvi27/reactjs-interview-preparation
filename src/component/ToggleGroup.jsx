// ToggleGroup.js
import React, { useRef, useState } from "react";

export function ToggleGroup({ options, value, onChange, allowDeselect = true }) {
  // refs to all buttons for focus management
  const btnRefs = useRef([]);
  const [focusIndex, setFocusIndex] = useState(0);


  // If the current value is clicked again, we deselect it (if allowDeselect is true)
  // Otherwise, we select the new value
  const handleActivate = (id) => {
    onChange(allowDeselect && value === id ? null : id);
  };

  const moveFocus = (nextIndex) => {
    const len = options.length;
    const idx = ((nextIndex % len) + len) % len; // wrap around
    setFocusIndex(idx);
    btnRefs.current[idx]?.focus();
  };

  return (
    <div role="group" aria-label="Toggle options" className="tg">
      {options.map((opt, i) => {
        const pressed = value === opt.id;
        return (
          <button
            key={opt.id}
            ref={(el) => (btnRefs.current[i] = el)}
            type="button"
            aria-pressed={pressed}
            className={`tg-btn ${pressed ? "is-active" : ""}`}
            onClick={() => handleActivate(opt.id)}
            onKeyDown={(e) => {
              console.log("keyed");
              console.log(e.key)
              switch (e.key) {
                case "ArrowRight":
                case "ArrowDown":
                  e.preventDefault();
                  moveFocus(i + 1);
                  break;
                case "ArrowLeft":
                case "ArrowUp":
                  e.preventDefault();
                  moveFocus(i - 1);
                  break;
                case "Home":
                  e.preventDefault();
                  moveFocus(0);
                  break;
                case "End":
                  e.preventDefault();
                  moveFocus(options.length - 1);
                  break;
                case "Enter":
                case " ":
                  e.preventDefault();
                  handleActivate(opt.id);
                  break;
              }
            }}
            tabIndex={i === focusIndex ? 0 : -1}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
