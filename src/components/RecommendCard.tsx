import {ActionIcon, Badge, Button, Flex, Group, Image, Rating, Stack, Text} from "@mantine/core";
import {Card} from "@mantine/core";
import {useState} from "react";
import {Add, Minus, ShoppingCart} from "iconsax-reactjs";
import Phone from "/public/phone.png"

type RecommendCardProps = {
    id?: number;
}

export const RecommendCard = ({id}: RecommendCardProps) => {
    const [isClicked, setIsClicked] = useState(0);
    return (
        <>
            <Card h={"100%"} key={id}>
                <Stack align={"center"}>
                    <Flex justify={"center"} w={"148px"} h={"148px"}>
                        <Image
                            src={Phone}
                            alt="Norway"
                        />
                    </Flex>
                </Stack>
                <Stack h={"100%"} gap={10} justify={"space-between"}>
                    <Text fw={600}>
                        Samsung Galaxy A57 8/256 GB, Awesome Navy
                    </Text>
                    <Flex>
                        <Text fw={700}>
                            5 699 000 so'm
                        </Text>
                    </Flex>
                    <Group>
                        <Badge bdrs={4} c={"#000"} color={"rgba(255,222,152,0.58)"}>
                            617 400 so'm x 12 oy
                        </Badge>
                        <Rating value={4} fractions={2} readOnly/>
                    </Group>
                    {isClicked ? (
                        <Flex
                            align="center"
                            justify="space-between"
                            w="100%"
                            bg={"rgba(0,107,255,0.09)"}
                            px={5}
                            py={4}
                            bdrs={10}
                        >
                            <ActionIcon
                                onClick={() => setIsClicked(isClicked - 1)}
                                color="#006BFF"
                                variant="transparent"
                                radius="xl"
                            >
                                <Minus/>
                            </ActionIcon>
                            <Text fw={600}>{isClicked}</Text>
                            <ActionIcon
                                onClick={() => setIsClicked(isClicked + 1)}
                                color="#006BFF"
                                variant="transparent"
                                radius="xl"
                            >
                                <Add/>
                            </ActionIcon>
                        </Flex>
                    ) : (
                        <Button
                            leftSection={<ShoppingCart size={20}/>}
                            onClick={() => setIsClicked(+1)}
                            bdrs={10}
                            color={"#006BFF"}
                        >
                            Savatka
                        </Button>
                    )}
                </Stack>
            </Card>
        </>
    )
}