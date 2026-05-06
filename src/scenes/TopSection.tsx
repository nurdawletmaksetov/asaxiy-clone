import {Flex} from "@mantine/core";
import {Container} from "../components/container/container.tsx";
import {AdCorousel} from "../components/AdCorousel.tsx";
import {RecommendCard} from "../components/RecommendCard.tsx";
import {useMediaQuery} from "@mantine/hooks";

export const TopSection = () => {
    const isMedium = useMediaQuery("(max-width: 1300px)");
    return (
        <Container>
            <Flex py={20} gap={"20px"} justify={"space-between"} align={"center"} w={"100%"} h={"100%"}>
                <Flex w={"100%"} h={"100%"}>
                    <AdCorousel/>
                </Flex>
                {!isMedium && (
                    <Flex w={"30%"} h={"100%"}>
                        <RecommendCard/>
                    </Flex>
                )}
            </Flex>
        </Container>
    )
}