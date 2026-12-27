import { useParams, Navigate } from "react-router-dom";
import logements from "../data/logements.json";

function PropertyPage() {
  const { id } = useParams();

  const property = logements.find((item) => item.id === id);

  if (!property) {
    return <Navigate to="/404" replace />;
  }

  return (
    <main>
      <h1>{property.title}</h1>
    </main>
  );
}

export default PropertyPage;
