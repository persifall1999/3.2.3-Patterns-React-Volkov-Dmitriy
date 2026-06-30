import { Center, Container, Loader, SimpleGrid, Text, Title } from "@mantine/core";
import type { Launch } from "../launch";
import { LaunchCard } from "./launchCard";

export interface LaunchListProps {
    launches: Launch[];
    loading: boolean;
    error: string | null;
    onSeeMore: (launch: Launch) => void;
}

export function LaunchList ({ launches, loading, error, onSeeMore }: LaunchListProps) {
    if (loading) {
        return (
            <Center style={ {height: '50vh'} }>
                <Loader size="xl"/>
            </Center>
        )
    }

    if (error) {
        return (
            <Center style={ {height: '50vh'} }>
                <Text c="red" size="lg" fw={500}>Ошибка загрузки данных: {error}</Text>
            </Center>
        )
    }

    return (
        <Container size="lg" py="xl" style={{ maxWidth: '754px', margin: '0 auto'}}>
            <Title ta="center" mb="20px">
                SpaceX Launches 2020
            </Title>

            <SimpleGrid 
                cols={{ base: 1, sm: 2, md: 3 }} 
                spacing="16px" 
                verticalSpacing="16px"
                 >
                {launches.map((launch) => (
                    <LaunchCard 
                        key={launch.flight_number} 
                        launch={launch} 
                        onSeeMore={onSeeMore} />
                ))}
            </SimpleGrid>
        </Container>
    )
}