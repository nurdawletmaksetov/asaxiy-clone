import {RecommendCard} from "./RecommendCard.tsx";
import {Grid} from "@mantine/core";

type Product = {
    id: number;
}

const product: Product[] = [
    {id: 1},
    {id: 2},
    {id: 3},
    {id: 4},
    {id: 5},
    {id: 6},
    {id: 7},
    {id: 8},
    {id: 9},
    {id: 10}
]

export const AllProducts = () => {
    return (
        <Grid grow>
            {product.map((item: Product) => (
                <Grid.Col span={2.4}>
                    <RecommendCard key={item.id} id={item.id}/>
                </Grid.Col>
            ))}
        </Grid>
    )
}