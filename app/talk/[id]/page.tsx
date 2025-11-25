import { Container } from "@/components/chat-container";
import { AppInitializer } from "@/components/AppInitializer";
export default async function Home() {
    return (
        <div>
            <AppInitializer />
            <Container />
        </div>
    );
}
