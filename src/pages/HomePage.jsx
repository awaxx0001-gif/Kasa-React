import Banner from "../components/Banner";
import bannerHome from "../assets/banner-home.jpg";
import PropertyCard from "../components/PropertyCard";
import logements from "../data/logements.json";

function HomePage() {
  return (
    <main>
      <Banner image={bannerHome} text="At home, everywhere, and anywhere" />

      <section className="property-grid" aria-label="Rental properties">
        {logements.map((property) => (
          <PropertyCard
            key={property.id}
            id={property.id}
            title={property.title}
            cover={property.cover}
          />
        ))}
      </section>
    </main>
  );
}

export default HomePage;
