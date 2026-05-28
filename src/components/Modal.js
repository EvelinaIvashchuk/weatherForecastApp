import { createPortal } from "react-dom";
import "../App.css";

const Modal = ({ children, onClose }) => {
  const modalRoot = document.getElementById("modal-root");

  return createPortal(
    <div className="modal-overlay">
      <div className="modal-window">
        {children}
        <button onClick={onClose} className="modal-btn">
          Закрити
        </button>
      </div>
    </div>,
    modalRoot
  );
};

export default Modal;