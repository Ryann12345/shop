const OrderCard = props => {
    const { id, title, imageUrl, price, quantity = 1, handleDelete, handleQuantityChange } = props;

    return (
        <div className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 mb-3 transition-all duration-300 hover:shadow-md">
            <div className="flex items-center gap-4 flex-1 min-w-0">
                <figure className="w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-gray-50 border border-gray-200">
                    <img className="w-full h-full object-contain p-1" src={imageUrl} alt={title} />
                </figure>
                <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-800 truncate">{title}</p>
                    <p className="text-lg font-bold text-gray-900">${price.toFixed(2)}</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                {handleQuantityChange && (
                    <div className="flex items-center gap-2 bg-gray-100 rounded-full p-1">
                        <button
                            onClick={() => handleQuantityChange(id, quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center rounded-full bg-white text-gray-600 hover:bg-gray-50 transition-colors shadow-sm"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
                            </svg>
                        </button>
                        <span className="w-6 text-center text-sm font-semibold text-gray-800">{quantity}</span>
                        <button
                            onClick={() => handleQuantityChange(id, quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center rounded-full bg-white text-gray-600 hover:bg-gray-50 transition-colors shadow-sm"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                        </button>
                    </div>
                )}
                <div className="text-right min-w-20">
                    <p className="text-sm text-gray-500">小计</p>
                    <p className="text-lg font-bold text-gray-900">${(price * quantity).toFixed(2)}</p>
                </div>
                {handleDelete && (
                    <button
                        onClick={() => handleDelete(id)}
                        className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all duration-200"
                        title="删除商品"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                    </button>
                )}
            </div>
        </div>
    );
}

export { OrderCard };
