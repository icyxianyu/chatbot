import { Container } from "@/components/container";
import { AppInitializer } from "@/components/AppInitializer";
export default async function Home() {
  return (
    <div>
      <AppInitializer />
      <Container />

    </div>
  );
}
