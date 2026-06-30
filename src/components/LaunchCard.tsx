import { Button, Card, Flex, Image, Text } from "@mantine/core";
import type { Launch } from "../launch";

export interface LaunchCardProps {
    launch: Launch;
    onSeeMore: (launch: Launch) => void;
}

export function LaunchCard ({ launch, onSeeMore }: LaunchCardProps) {
    return (
        <Card shadow="sm" padding="md" radius="md" withBorder style={{ height: '290px', width: '230px', margin: '0 auto' }}>
            <Flex direction="column" align="center" justify="space-between" style={{ height: '100%', gap: '16px' }}>
                <Flex direction="column" align="center" style={{ width: '100%' }}> 
                    <div style={{ height: '100px', 
                                  display: 'flex', 
                                  alignItems: 'center', 
                                  justifyContent: 'center',
                                  marginBottom: '12px' }}>
                        <Image src={launch.links?.mission_patch_small}
                               alt={launch.mission_name}
                               style={{ maxHeight: '100px',
                                        maxWidth: '100px',
                                        objectFit: 'contain',
                                        marginTop: '20px',
                                        marginBottom: '10px',
                                }} />
                    </div>

                    <Text fw={500} size="md" ta="center" mt="12px">
                        {launch.mission_name}
                    </Text>

                    <Text size="md" ta="center" mt="12px" c="dimmed">
                        {launch.rocket?.rocket_name || 'Неизветсная ракета'}
                    </Text>
                </Flex>

                <Button fullWidth onClick={() => {onSeeMore(launch)}} color="blue" radius="md">
                    See more
                </Button>

            </Flex>
        </Card>
    )
}