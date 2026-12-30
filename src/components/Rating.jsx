import starActive from "../assets/star-active.svg";
import starInactive from "../assets/star-inactive.svg";

function Rating({ rating }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div
      className="property-rating"
      role="img"
      aria-label={`Rating: ${rating} out of 5 stars`}
    >
      {stars.map((star) => (
        <img
          key={star}
          src={star <= Number(rating) ? starActive : starInactive}
          alt=""
        />
      ))}
    </div>
  );
}

export default Rating;
