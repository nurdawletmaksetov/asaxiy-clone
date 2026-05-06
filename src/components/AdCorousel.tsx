import {Carousel} from "@mantine/carousel";
import {Image} from "@mantine/core";

const ads: { id: number; img: string; }[] = [
    {
        id: 1,
        img: "ad2.png"
    },
    {
        id: 2,
        img: "ad1.png"
    },
    {
        id: 3,
        img: "ad3.png"
    }
]

export const AdCorousel = () => {
    return (
        <>
            <Carousel
                h={"100%"}
                emblaOptions={{
                    loop: true,
                    align: 'center'
                }}
                bdrs={10}
                withIndicators
            >
                {ads.map((ad) => (
                    <Carousel.Slide
                        bdrs={10}
                    >
                        <Image
                            bdrs={10}
                            src={ad.img}/>
                    </Carousel.Slide>
                ))}
            </Carousel>
        </>
    )
}