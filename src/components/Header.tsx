import {Flex, Image, Stack} from "@mantine/core";
import {Container} from "./container/container";
import {CatalogMenu} from "./CatalogMenu";
import {Search} from "./Search.tsx";
import {HeaderButton} from "./HeaderButton.tsx";
import {
    ArrowSwapVertical,
    Card, HamburgerMenu,
    Heart,
    LanguageSquare,
    ShoppingCart,
    TruckFast,
    User
} from "iconsax-reactjs";
import {useMediaQuery} from "@mantine/hooks";

type ButtonType = {
    id: number;
    text?: string;
    icon?: string | React.ReactNode;
}

const button: ButtonType[] = [
    {
        id: 1,
        icon: <ArrowSwapVertical/>,
        text: "Taqqoslash"
    },
    {
        id: 2,
        icon: <Card/>,
        text: "To'lov"
    },
    {
        id: 3,
        icon: <TruckFast/>,
        text: "Trek"
    },
    {
        id: 4,
        icon: <ShoppingCart/>,
        text: "Savatcha"
    },
    {
        id: 5,
        icon: <Heart/>,
        text: "Sevimlilar"
    },
    {
        id: 6,
        icon: <LanguageSquare/>,
        text: "O'zbekcha"
    },
    {
        id: 7,
        icon: <User/>,
        text: "Kirish"
    },
]

export const Header = () => {
    const isMedium = useMediaQuery("(max-width: 1300px)");
    const isSmall = useMediaQuery("(max-width: 835px)");
    return (
        <Flex style={{position: "sticky", top: "0", zIndex: 999}} w={"100%"} bg={'#FFFFFF'} py={17}>
            <Container>
                <Stack gap={isSmall ? 10 : 0}>
                    <Flex w={"100%"} align={"center"} gap={10} justify="space-between">
                        <Flex align={"center"} w={"100%"} gap={10}>
                            <Flex h={"100%"}>
                                <Image src={`https://asaxiy.uz/custom-assets/images/company/asaxiy-logo.svg`}/>
                            </Flex>
                            {!isSmall && (
                                <Flex h={"100%"} align={"center"}>
                                    <CatalogMenu/>
                                </Flex>
                            )}
                        </Flex>
                        {!isSmall && (
                            <Flex w={"100%"}>
                                <Search isSmall={isSmall}/>
                            </Flex>
                        )}
                        {isMedium ? (
                            <HamburgerMenu size={isSmall ? 30 : 50}/>
                        ) : (
                            <Flex w={"100%"} align={"center"} justify={"space-between"}>
                                {button.map((button: ButtonType) => (
                                    <HeaderButton text={button.text} src={button.icon}/>
                                ))}
                            </Flex>
                        )}
                    </Flex>
                    {isSmall && (
                        <Flex w={"100%"}>
                            <Search isSmall={isSmall}/>
                        </Flex>
                    )}
                </Stack>
            </Container>
        </Flex>
    );
};
