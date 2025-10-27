import { FaHeart, FaStar } from "react-icons/fa";
import { Link } from "react-router";

const Card = ({ image, price, rating, reviews, toyName, toyId }) => {
  const product = {
    image: image, // তোমার ইমেজের পাথ দিন
    name: toyName,
    price: price,
    rating: rating,
    reviews: reviews,
  };

  return (
    <div className="card  bg-base-100 shadow-lg hover:shadow-xl transition">
      <figure className="px-4 pt-4">
        <img
          src={product.image}
          alt={product.name}
          className="rounded-xl object-cover w-full h-40"
        />
      </figure>
      <div className="card-body items-center text-center">
        <div className="w-full flex justify-between items-start">
          <h2 className="card-title text-base">{product.name}</h2>
          <FaHeart className="text-gray-400 hover:text-red-500 cursor-pointer" />
        </div>
        <p className="text-gray-800 font-semibold">
          ${product.price.toFixed(2)}
        </p>
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <FaStar className="text-yellow-400" />
          <span>{product.rating}</span>
          <span>({product.reviews})</span>
        </div>
        <div className="card-actions mt-3">
          <Link to={`/${toyId}`} className="btn btn-outline btn-sm w-full">
            Vew Product
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Card;
