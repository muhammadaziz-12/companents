import "./card.css";
import Btn from "../button/btn";

function Card() {
  return (
 <div className="card">
      <div className="img">📱</div>
      <h3 className="nomi">Phone</h3>
      <p className="narx">$500</p>
      <Btn />
    </div>
  );
}

export default Card;