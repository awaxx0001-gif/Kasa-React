import Banner from "../components/Banner";
import bannerHome from "../assets/banner-home.jpg";

function HomePage() {
  return (
    <main>
      <Banner image={bannerHome} text="At home, everywhere, and anywhere" />
    </main>
  );
}

export default HomePage;
