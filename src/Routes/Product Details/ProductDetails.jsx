import { useEffect } from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { saveShopToBuy } from '../../local storage/ShopStorage';
import { FaDollarSign } from 'react-icons/fa';

const ProductDetails = () => {
    const shops = useLoaderData();
    const { id } = useParams();
    const idInt = parseInt(id);
    const shop = shops.find(shop => shop.id === idInt);

    // BUG FIX: shop must be defined BEFORE useEffect that references it
    useEffect(() => {
        if (shop) {
            document.title = `TM | ${shop.name} Details`;
        } else {
            document.title = "TM | Product Details";
        }
    }, [shop]);

    // BUG FIX: Handle case where shop is not found
    if (!shop) {
        return (
            <div className="text-center text-white text-2xl mt-20">
                <p>Product not found.</p>
            </div>
        );
    }

    const handleBuyNow = () => {
        saveShopToBuy(idInt);
        toast.success("Product added to your cart! View it in Orders.");
    };

    return (
        <div>
            <div className="glass p-[40px]">
                <div className="text-center mb-[100px]">
                    <h1 className="text-5xl font-bold text-cyan-400">Shop Details</h1>
                </div>
                <div className="hero">
                    <div className="hero-content flex-col lg:flex-row-reverse gap-10">
                        <img
                            src={shop.image}
                            className="max-w-sm rounded-lg shadow-2xl"
                            alt={shop.name}
                        />
                        <div className='text-white flex flex-col gap-3 max-w-lg'>
                            <h2 className="text-4xl font-bold">{shop.name}</h2>
                            <p className="text-xl text-cyan-400 font-semibold">{shop.brand_name}</p>
                            <p className='font-semibold text-3xl flex items-center gap-2'>
                                {shop.price} <FaDollarSign />
                            </p>
                            <p className='text-white text-lg'>{shop.description}</p>
                        </div>
                    </div>
                </div>
                <div className="text-center mt-10">
                    <button
                        onClick={handleBuyNow}
                        className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400"
                    >
                        Add to Cart 🛒
                    </button>
                </div>
            </div>
            <ToastContainer position="top-right" autoClose={3000} />
        </div>
    );
};

export default ProductDetails;
