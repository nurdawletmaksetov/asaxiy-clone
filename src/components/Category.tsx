import {Flex, Scroller, Text} from "@mantine/core";
import {Container} from "./container/container.tsx";

type Categories = {
    id: number;
    text: string;
}

const categories: Categories[] = [
    {
        id: 1,
        text: "Super Narx"
    },
    {
        id: 2,
        text: "Ustamasiz Nasiya!"
    },
    {
        id: 3,
        text: "Smartfonlar"
    },
    {
        id: 4,
        text: "Maishiy texnika"
    },
    {
        id: 5,
        text: "Kitoblar"
    },
    {
        id: 6,
        text: "Televizorlar"
    },
    {
        id: 7,
        text: "Noutbuklar"
    },
    {
        id: 8,
        text: "Asaxiy Books kitoblari"
    },
    {
        id: 9,
        text: "Kiyimlar"
    },
    {
        id: 10,
        text: "Telefon Aksessuarlari"
    }
]

export const Category = () => {
    return (
        <Flex bg="#FFFFFF" py={16} style={{borderTop: "1px solid #eeeeee"}}>
            <Container>
                <Scroller>
                    <Flex style={{cursor: "pointer"}} gap={40} justify={"space-between"}>
                        {categories.map((category) => (
                            <Text fz={18} fw={400}>
                                {category.text}
                            </Text>
                        ))}
                    </Flex>
                </Scroller>
            </Container>
        </Flex>
    )
}