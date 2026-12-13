import { Dashboard } from "@/components/dashboard";
import type { SimulationMode } from "@/lib/data";

type HomePageProps = {
  searchParams: Promise<{ simulate?: string | string[] }>;
};

function getSimulationMode(value: string | string[] | undefined): SimulationMode {
  const mode = Array.isArray(value) ? value[0] : value;
  return mode === "slow" || mode === "error" || mode === "empty" ? mode : null;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;

  return (
    <Dashboard
      simulate={getSimulationMode(params.simulate)}
      isDevelopment={process.env.NODE_ENV === "development"}
    />
  );
}
