import { useContext } from "react";
import { ShoppingCarContext } from "../../Context";

const Card = (data) => {
    const {
        openProductDetail,
        closeProductDetail,
        setProductToShow,
        cartProducts,
        addToCart,
        openCheckoutSideMenu,
        favorites,
        toggleFavorite
    } = useContext(ShoppingCarContext)

    const showProduct = (productDetail) => {
        openProductDetail();
        setProductToShow(productDetail);
        closeCheckoutSideMenu();
    }

    const handleAddToCart = (event, productData) => {
        event.stopPropagation();
        addToCart(productData);
    }

    const handleToggleFavorite = (event, productId) => {
        event.stopPropagation();
        toggleFavorite(productId);
    }

    const isInCart = cartProducts.some(product => product.id === data.data.id);
    const isFavorite = favorites.includes(data.data.id);

    return (
        <div
            className='group bg-white cursor-pointer w-full max-w-xs rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-gray-200'
            onClick={() => showProduct(data.data)}>
            <figure className='relative w-full aspect-square overflow-hidden bg-gray-50'>
                <img
                    className='w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105'
                    src={data.data.image}
                    alt={data.data.title}
                />
                <span className='absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full text-gray-700 text-xs font-medium px-3 py-1 shadow-sm'>
                    {data.data.category}
                </span>
                <div className='absolute top-3 right-3 flex flex-col gap-2'>
                    <button
                        onClick={(event) => handleToggleFavorite(event, data.data.id)}
                        className={`flex justify-center items-center w-8 h-8 rounded-full shadow-md transition-all duration-300 ${
                            isFavorite
                                ? 'bg-red-500 text-white'
                                : 'bg-white text-gray-600 hover:bg-red-50 hover:text-red-500'
                        }`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill={isFavorite ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                    </button>
                </div>
                <div className='absolute bottom-3 right-3'>
                    <button
                        onClick={(event) => handleAddToCart(event, data.data)}
                        className={`flex justify-center items-center w-10 h-10 rounded-full shadow-lg transition-all duration-300 ${
                            isInCart
                                ? 'bg-green-500 text-white'
                                : 'bg-black text-white hover:bg-gray-800 hover:scale-110'
                        }`}
                    >
                        {isInCart ? (
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                        )}
                    </button>
                </div>
            </figure>
            <div className="p-4">
                <p className="text-sm text-gray-500 mb-1 truncate">{data.data.title}</p>
                <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900">${data.data.price.toFixed(2)}</span>
                    {isInCart && (
                        <span className="text-xs text-green-600 font-medium">
                            已加入购物车
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}

export { Card }
