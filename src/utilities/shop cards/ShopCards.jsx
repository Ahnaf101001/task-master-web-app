import PropTypes from 'prop-types';
import { FaDollarSign } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ShopCards = ({ shop }) => {
    const { id, name, brand_name, image, price, description } = shop;

    return (
        <div className="card w-full glass p-4">
            <figure>
                <img
                    src={image}
                    alt={name}
                    className="rounded-lg h-48 w-full object-cover"
                />
            </figure>
            <div className="card-body text-white">
                <h2 className="card-title">{name}</h2>
                <p className="text-cyan-400 font-semibold">{brand_name}</p>
                <p className='font-semibold flex items-center gap-1'>
                    <FaDollarSign className="text-cyan-400" />{price}
                </p>
                <p className='text-white text-sm line-clamp-2'>{description}</p>
                <div className="card-actions justify-end">
                    <Link to={`/shop/${id}`}>
                        <button className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400">
                            Details
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ShopCards;

ShopCards.propTypes = {
    shop: PropTypes.object,
};
