import { useEffect } from "react";
import ShopSection from "../../utilities/shop section/ShopSection";

const Shop = () => {
    useEffect(() => {
        document.title = "TM | Shop";
    }, []);

    return (
        <div>
            <ShopSection />
        </div>
    );
};

export default Shop;
