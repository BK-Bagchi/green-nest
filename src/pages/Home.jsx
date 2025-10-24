import Hero from "./components/Hero";
import TopRatedPlants from "./components/TopRatedPlants";
import PlantCareTips from "./components/PlantCareTips";
import GreenExperts from "./components/GreenExperts";
import EcoDecorIdeas from "./components/EcoDecorIdeas";
import PlantOfTheWeek from "./components/PlantOfTheWeek";

const Home = () => {
  return (
    <div className="bg-[#FAFAFA] text-[#263238]">
      <Hero />
      <TopRatedPlants />
      <PlantCareTips />
      <GreenExperts />
      <EcoDecorIdeas />
      <PlantOfTheWeek />
    </div>
  );
};

export default Home;
