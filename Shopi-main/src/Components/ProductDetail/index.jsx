import { useContext } from 'react';
import { ShoppingCarContext } from '../../Context';
import './styles.css'

const ProductDetail = () => {
    const {
        isProductDetailOpen,
        closeProductDetail,
        productToShow,
        addToCart,
        cartProducts,
        favorites,
        toggleFavorite
    } = useContext(ShoppingCarContext);

    const isInCart = cartProducts.some(p => p.id === productToShow?.id);
    const isFavorite = favorites.includes(productToShow?.id);

    const handleAddToCart = () => {
        if (productToShow) {
            addToCart(productToShow);
        }
    };

    const handleToggleFavorite = (e) => {
        e.stopPropagation();
        if (productToShow) {
            toggleFavorite(productToShow.id);
        }
    };

    if (!isProductDetailOpen) return null;

    return (
        <aside
            className='fixed inset-0 z-[45] flex items-center justify-center'>
            <div
                className='absolute inset-0 bg-black/50 backdrop-blur-sm'
                onClick={closeProductDetail}
            />
            <div className='relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 max-h-[90vh] overflow-hidden'>
                <div className='flex justify-between items-center p-6 border-b border-gray-100'>
                    <h2 className='font-bold text-xl text-gray-900'>商品详情</h2>
                    <div className='flex items-center gap-2'>
                        <button
                            onClick={handleToggleFavorite}
                            className={`p-2 rounded-full transition-colors ${
                                isFavorite
                                    ? 'bg-red-50 text-red-500'
                                    : 'hover:bg-gray-100 text-gray-400'
                            }`}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill={isFavorite ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                            </svg>
                        </button>
                        <button
                            onClick={closeProductDetail}
                            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-gray-600">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>
                <div className='overflow-y-auto max-h-[calc(90vh-200px)]'>
                    <figure className='p-6 bg-gray-50'>
                        <img
                            className='w-full h-64 object-contain mx-auto'
                            src={productToShow.image}
                            alt={productToShow.title}
                        />
                    </figure>
                    <div className='p-6'>
                        <div className='mb-4'>
                            <span className='inline-block px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full mb-2'>
                                {productToShow.category}
                            </span>
                            <h3 className='text-lg font-semibold text-gray-900 mb-2'>{productToShow.title}</h3>
                            <p className='text-3xl font-bold text-gray-900'>${productToShow.price?.toFixed(2)}</p>
                        </div>
                        <div>
                            <h4 className='text-sm font-semibold text-gray-700 mb-2'>商品描述</h4>
                            <p className='text-gray-600 text-sm leading-relaxed'>{productToShow.description}</p>
                        </div>
                    </div>
                </div>
                <div className='p-6 border-t border-gray-100 bg-white'>
                    <button
                        onClick={handleAddToCart}
                        className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-200 ${
                            isInCart
                                ? 'bg-green-500 text-white hover:bg-green-600'
                                : 'bg-black text-white hover:bg-gray-800 active:scale-[0.98]'
                        }`}
                    >
                        {isInCart ? '✓ 已加入购物车' : '加入购物车'}
                    </button>
                </div>
            </div>
        </aside>
    )
};

export { ProductDetail };
