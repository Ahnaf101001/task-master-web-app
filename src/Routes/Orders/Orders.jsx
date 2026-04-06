import { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { getStoredShopToBuy } from "../../local storage/ShopStorage";

const Orders = () => {
    useEffect(() => {
        document.title = "TM | Orders";
    }, []);

    const shops = useLoaderData();
    const [shopsBought, setShopsBought] = useState([]);

    useEffect(() => {
        const storedShopIds = getStoredShopToBuy();
        if (shops && shops.length > 0) {
            const bought = shops.filter(shop => storedShopIds.includes(shop.id));
            setShopsBought(bought);
        }
    }, [shops]);

    return (
        <div className="pb-10">
            <h1 className="text-5xl text-white text-center mb-[100px]">Your Order List</h1>
            {shopsBought.length === 0 ? (
                <div className="text-center text-white text-xl">
                    <p>No orders yet. Go to the shop to add items!</p>
                </div>
            ) : (
                shopsBought.map(shop => (
                    <div key={shop.id}>
                        <div className="hero glass mb-[100px]">
                            <div className="hero-content flex-col lg:flex-row">
                                <img
                                    src={shop.image}
                                    className="max-w-sm rounded-lg shadow-2xl"
                                    alt={shop.name}
                                />
                                <div className="text-white flex flex-col gap-3">
                                    <h1 className="text-5xl font-bold">{shop.name}</h1>
                                    <p className="text-xl text-cyan-400">{shop.brand_name}</p>
                                    <p className="text-xl">{shop.description}</p>
                                    <p className="text-xl font-bold">${shop.price}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default Orders;
