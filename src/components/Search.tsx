import {Button, Flex, TextInput} from "@mantine/core";
import {SearchNormal} from "iconsax-reactjs";

type SearchProps = {
    isSmall: boolean;
}

export const Search = ({isSmall}: SearchProps) => {
    return (
        <Flex w={isSmall ? "100%" : 480} p={2} bdrs={10} bg={"#006BFF"}>
            <TextInput w={isSmall ? "100%" : "80%"}
                       placeholder={"Qidirish..."}
                       styles={{
                           input: {
                               borderBottomLeftRadius: 8,
                               borderTopLeftRadius: 8,
                               borderBottomRightRadius: 0,
                               borderTopRightRadius: 0,
                           }
                       }}/>
            <Button w={"20%"} bg={"transparent"} fz={16}>
                {isSmall ? (
                    <SearchNormal size={20}/>
                ) : (
                    "Qidirish"
                )}
            </Button>
        </Flex>
    )
}