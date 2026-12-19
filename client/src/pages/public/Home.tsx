import HeroSlider from "../../components/home/HeroSlider";
import CategorySection from "../../components/home/CategorySection";
import FeaturedProducts from "../../components/home/FeaturedProducts";
import HomeSections from "../../components/home/HomeSections";

const Home = () => {
  return (
    <main>
      <HeroSlider />
      <CategorySection />
      <FeaturedProducts />
      <HomeSections />
    </main>
  );
};

export default Home;
