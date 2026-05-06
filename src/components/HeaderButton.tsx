import {Button, Stack, Text} from "@mantine/core";
import {type ReactNode, useState} from "react";

type HeaderButtonProps = {
    text?: string;
    src?: string | ReactNode;
}

export const HeaderButton = ({src, text}: HeaderButtonProps) => {
    const [isHover, setHover] = useState(false);
    return (
        <>
            <Button style={{overflow: "visible", transition: "all .2s ease-in-out"}} onMouseEnter={() => setHover(true)}
                    onMouseLeave={() => setHover(false)}
                    px={10} c={isHover ? "#006BFF" : "#000"} h={"100%"} w={"100%"} variant={"transparent"}>
                <Stack gap={0} align={"center"} justify={"space-between"}>
                    {src}
                    <Text fw={600} fz={16}>
                        {text}
                    </Text>
                </Stack>
            </Button>
        </>
    )
}