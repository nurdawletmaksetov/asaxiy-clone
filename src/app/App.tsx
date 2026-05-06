import {Header} from "../components/Header";
import "./styles/App.css";
import {Category} from "../components/Category.tsx";
import {Stack} from "@mantine/core";
import {TopSection} from "../scenes/TopSection.tsx";
import {ProductsSection} from "../scenes/ProductsSection.tsx";

function App() {
    return (
        <div style={{backgroundColor: "#e9f4ffb3"}}>
            <Header/>
            <Category/>
            <Stack gap={0}>
                <TopSection/>
                <ProductsSection/>
            </Stack>
        </div>
    );
}

export default App;
