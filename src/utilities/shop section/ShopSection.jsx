import { useEffect, useState } from "react";
import ShopCards from "../shop cards/ShopCards";

const ShopSection = () => {
    const [shops, setShops] = useState([]);
    const [dataLength, setDataLength] = useState(6);

    useEffect(() => {
        // BUG FIX: use leading slash for public folder assets
        fetch('/shops.json')
            .then(res => res.json())
            .then(data => setShops(data))
            .catch(err => console.error("Failed to load shops:", err));
    }, []);

    return (
        <div className="animate__animated animate__fadeIn">
            <div className="m-auto text-center flex flex-col gap-[32px] text-white mb-[50px]">
                <h1 className="text-5xl font-bold">Available Products</h1>
                {/* BUG FIX: was copy-pasted event description, now correct shop text */}
                <p className="text-xl max-w-3xl mx-auto">
                    Browse our full collection of sports gear, clothing, and equipment from top brands.
                    Find everything you need to train harder, perform better, and look great doing it.
                </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-8 mt-[100px]">
                {shops.slice(0, dataLength).map(shop => (
                    <ShopCards key={shop.id} shop={shop} />
                ))}
            </div>
            {dataLength < shops.length && (
                <div className="text-center mt-[50px] mb-[50px]">
                    <button
                        onClick={() => setDataLength(shops.length)}
                        className="btn text-xl border-cyan-400 hover:border-cyan-400 bg-cyan-400 hover:bg-white hover:text-cyan-400 text-white"
                    >
                        Show All Products
                    </button>
                </div>
            )}
        </div>
    );
};

export default ShopSection;
