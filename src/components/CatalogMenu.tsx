import {Button, Menu} from "@mantine/core";
import {HamburgerMenu} from "iconsax-reactjs";
import {useState} from "react";

export const CatalogMenu = () => {
    const [isHover, setIsHover] = useState(false);
    return (
        <Menu>
            <Menu.Target>
                <Button
                    onMouseEnter={() => setIsHover(true)}
                    onMouseLeave={() => setIsHover(false)}
                    h={40}
                    bdrs={10}
                    fw={"bold"}
                    w={"100%"}
                    leftSection={<HamburgerMenu/>}
                    bg={isHover ? "" : "#006BFF"}
                    variant={isHover ? "outline" : "filled"}
                    style={{
                        borderColor: isHover ? "#006BFF" : "",
                        color: isHover ? "#006BFF" : "",
                        transition: "all .2s ease-in-out",
                    }}
                >
                    Bo'limlar
                </Button>
            </Menu.Target>
        </Menu>
    );
};
