
import { useRef } from "react";

function FocusInput() {
  const inputRef = useRef();

  const focus = () => inputRef.current.focus();

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Yaz..." />
      <button onClick={focus}>Focus</button>
    </div>
  );
}

export default FocusInput;
