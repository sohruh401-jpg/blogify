import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "./Icons";

function PasswordInput(props) {
  const [show, setShow] = useState(false);

  return (
    <div className="password-field">
      <input {...props} type={show ? "text" : "password"} />
      <button
        type="button"
        className="eye-btn"
        onClick={() => setShow(!show)}
        aria-label={show ? "Hide password" : "Show password"}
      >
        {show ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
      </button>
    </div>
  );
}

export default PasswordInput;
