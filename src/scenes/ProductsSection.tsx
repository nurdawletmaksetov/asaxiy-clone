import {Container} from "../components/container/container.tsx";
import {Stack, Title} from "@mantine/core";
import {AllProducts} from "../components/AllProducts.tsx";

export const ProductsSection = () => {
    return (
        <Container>
            <Stack pb={20} gap={20}>
                <Title fz={28}>
                    Ommovop Tovarlar
                </Title>
                <AllProducts/>
            </Stack>
        </Container>
    )
}