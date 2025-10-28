import { useEffect, useState } from "react";
import { Link, useLoaderData, useParams, useSearchParams } from "react-router";

const ProductDetailsPage = () => {
  const data = useLoaderData();
  const { userID } = useParams();
  // const singleData = data.find((d) => d.toyId == userID);
  // console.log(singleData);
  const [sigleProduct, setSigleProduct] = useState({});
  useEffect(() => {
    const singleData = data.find((single) => single.toyId == userID);
    console.log(singleData);
    setSigleProduct(singleData);
  }, [data, userID]);

  const product = {
    name: sigleProduct?.toyName,
    price: sigleProduct?.price,
    rating: sigleProduct?.price,
    description: sigleProduct?.description,
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 text-sm breadcrumbs">
          <ul>
            <li>
              <Link to={"/"}>Home</Link>
            </li>

            <li>{product.name}</li>
          </ul>
        </div>

        <div className="flex flex-wrap -mx-4">
          <div className="w-full lg:w-1/2 px-4 mb-8 lg:mb-0">
            {" "}
            <img src={sigleProduct?.pictureURL} alt="" />
          </div>

          <div className="w-full lg:w-1/2 px-4">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
              {product.name}
            </h1>

            <div className="flex items-center mb-6">
              <div className="rating rating-sm mr-2"></div>
              <span className="text-gray-600 font-semibold">
                {product.rating}
              </span>
              <span className="text-gray-400 ml-2">
                ({product.reviewCount} Reviews)
              </span>
            </div>

            <p className="text-5xl font-bold text-primary mb-8">
              ${product.price}
            </p>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-10">
              <button className="btn btn-primary btn-lg flex-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                Add to Cart
              </button>
              <button className="btn btn-outline btn-lg flex-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                Save to Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
