import { useState } from "react";

export default function StarRating() {
  const [myRating, setMyRating] = useState(0);
  const ratings = [1, 2, 3, 4, 5];

  return (
    <div className="stars">
      {ratings.map((n) => (
        <button key={n} className="star" onClick={() => setMyRating(n)}>
          {n <= myRating ? "★" : "☆"}
        </button>
      ))}
      {myRating > 0 ? (
        <>
          <span className="score">
            {myRating}/{ratings.length}
          </span>
          <button className="clear" onClick={() => setMyRating(0)}>
            Limpar
          </button>
        </>
      ) : (
        <div></div>
      )}
    </div>
  );
}
