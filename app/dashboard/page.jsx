import TrendingProducts from "../components/trending/TrendingProducts";
import Particles from "../Particles";

export default async function Dashboard() {
  return (
    <div className="flex w-full bg-black h-screen flex-col items-center justify-center">
      <div style={{ width: "100%", height: "600px", position: "relative" }}>
        <Particles
          particleColors={["#ffffff"]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover
          alphaParticles={false}
          disableRotation={false}
          pixelRatio={1}
        />
      </div>

      <div className="absolute cursor-pointer ">
        <TrendingProducts />
      </div>
    </div>
  );
}
