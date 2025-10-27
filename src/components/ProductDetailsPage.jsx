import { Link, useLoaderData, useParams } from "react-router";

const ProductDetailsPage = () => {
  const data = useLoaderData();
  const { userID } = useParams();
  const singleData = data.find((d) => d.toyId == userID);

  const { pictureURL, price, rating, toyName, description } = singleData;
  const product = {
    name: toyName,
    price: price,
    rating: rating,
    reviewCount: 24,
    description: description,
    features: [
      "Made from 100% food-grade, non-toxic plastic.",
      "Leak-proof seal with easy-to-open latches.",
      "Microwave and dishwasher safe.",
      "Includes removable divider for meal separation.",
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumbs or Back Link */}
        <div className="mb-6 text-sm breadcrumbs">
          <ul>
            <li>
              <Link to={"/"}>Home</Link>
            </li>

            <li>{product.name}</li>
          </ul>
        </div>

        {/* Product Layout: Image and Details */}
        <div className="flex flex-wrap -mx-4">
          {/* Left Column: Image Gallery (using our mock image) */}
          <div className="w-full lg:w-1/2 px-4 mb-8 lg:mb-0">
            <img src={pictureURL} alt="" />
          </div>

          {/* Right Column: Product Info & Actions */}
          <div className="w-full lg:w-1/2 px-4">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
              {product.name}
            </h1>

            {/* Rating and Reviews */}
            <div className="flex items-center mb-6">
              <div className="rating rating-sm mr-2">
                {[...Array(5)].map((_, i) => (
                  <input
                    key={i}
                    type="radio"
                    name="rating-1"
                    className="mask mask-star-2 bg-yellow-400"
                    disabled
                    checked={i + 1 === Math.floor(product.rating)}
                  />
                ))}
              </div>
              <span className="text-gray-600 font-semibold">
                {product.rating}
              </span>
              <span className="text-gray-400 ml-2">
                ({product.reviewCount} Reviews)
              </span>

              {/* Sale/Feature Badge using daisyUI */}
              <span className="badge badge-lg badge-success ml-4 text-white">
                NEW ARRIVAL
              </span>
            </div>

            {/* Price */}
            <p className="text-5xl font-bold text-primary mb-8">
              ${product.price.toFixed(2)}
            </p>

            {/* Product Options (Placeholder) */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Color:
              </h3>
              <div className="flex space-x-3">
                <button className="w-8 h-8 rounded-full bg-blue-500 ring-2 ring-offset-2 ring-blue-500 transition-shadow"></button>
                <button className="w-8 h-8 rounded-full bg-pink-500 hover:ring-2 hover:ring-offset-2 hover:ring-pink-500 transition-shadow"></button>
                <button className="w-8 h-8 rounded-full bg-green-500 hover:ring-2 hover:ring-offset-2 hover:ring-green-500 transition-shadow"></button>
              </div>
            </div>

            {/* Action Buttons (Add to Cart / Buy Now) */}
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

        {/* Product Tabs: Description, Features, Reviews */}
        <div className="mt-12">
          {/* daisyUI Tabs Component */}
          <div role="tablist" className="tabs tabs-lifted">
            <input
              type="radio"
              name="product_tabs"
              role="tab"
              className="tab"
              aria-label="Description"
              defaultChecked
            />
            <div
              role="tabpanel"
              className="tab-content bg-white border-base-300 rounded-box p-6"
            >
              <h2 className="text-2xl font-semibold mb-3">
                About the Lunch Box
              </h2>
              <p className="text-gray-700">{product.description}</p>
            </div>

            <input
              type="radio"
              name="product_tabs"
              role="tab"
              className="tab"
              aria-label="Features"
            />
            <div
              role="tabpanel"
              className="tab-content bg-white border-base-300 rounded-box p-6"
            >
              <h2 className="text-2xl font-semibold mb-3">Key Features</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {product.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>

            <input
              type="radio"
              name="product_tabs"
              role="tab"
              className="tab"
              aria-label={`Reviews (${product.reviewCount})`}
            />
            <div
              role="tabpanel"
              className="tab-content bg-white border-base-300 rounded-box p-6"
            >
              <h2 className="text-2xl font-semibold mb-3">Customer Reviews</h2>
              <p className="text-gray-700">
                No reviews yet. Be the first to review this product!
              </p>
              {/* Review section would go here, maybe a separate ReviewList component */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
