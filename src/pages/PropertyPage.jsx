import { useParams, Navigate } from "react-router-dom";
import logements from "../data/logements.json";
import Slideshow from "../components/Slideshow";
import Host from "../components/Host";
import Rating from "../components/Rating";

function PropertyPage() {
  const { id } = useParams();

  const property = logements.find((item) => item.id === id);

  if (!property) {
    return <Navigate to="/404" replace />;
  }

  return (
    <main>
      <Slideshow key={property.id} pictures={property.pictures} />
      <div className="property-info">
        <div className="property-details">
          <h1 className="property-title">{property.title}</h1>

          <p className="property-location">{property.location}</p>

          <div className="property-tags">
            {property.tags.map((tag) => (
              <span className="property-tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="property-host-rating">
          <Host name={property.host.name} picture={property.host.picture} />

          <Rating rating={property.rating} />
        </div>
      </div>
    </main>
  );
}

export default PropertyPage;
