import "./ColorPicker.css";

function ColorPicker() {
  return (
    <div className="color-picker">
      <div className="picker-bubble">
        <span className="dot orange active"></span>
        <span className="dot teal"></span>
        <span className="dot grey"></span>
      </div>

      <div className="drag-circle">
        <span className="inner-dot"></span>
      </div>
    </div>
  );
}

export default ColorPicker;
