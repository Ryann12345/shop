import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCarContext } from '../../Context'
import { OrderCard } from '../OrderCard';
import './styles.css'

const CheckoutSideMenu = () => {
    const {
        isCheckoutSideMenuOpen,
        closeCheckoutSideMenu,
        cartProducts,
        removeFromCart,
        updateQuantity,
        getCartTotal,
        order,
        setOrder,
        setSearchByTitle,
        setSearchByCategory,
        setCartProducts
    } = useContext(ShoppingCarContext);

    const [deleteConfirm, setDeleteConfirm] = useState(null);
    const [checkoutSuccess, setCheckoutSuccess] = useState(false);

    const handleDelete = (id) => {
        setDeleteConfirm(id);
    };

    const confirmDelete = () => {
        if (deleteConfirm) {
            removeFromCart(deleteConfirm);
            setDeleteConfirm(null);
        }
    };

    const cancelDelete = () => {
        setDeleteConfirm(null);
    };

    const handleQuantityChange = (id, quantity) => {
        updateQuantity(id, quantity);
    };

    const getTotalItems = () => {
        return cartProducts.reduce((count, product) => count + product.quantity, 0);
    };

    const handleCheckout = () => {
        if (cartProducts.length === 0) return;

        const date = new Date()

        const orderToAdd = {
            id: Date.now(),
            date: date.toLocaleDateString('zh-CN'),
            time: date.toLocaleTimeString('zh-CN'),
            timestamp: date.toISOString(),
            products: [...cartProducts],
            totalProducts: getTotalItems(),
            totalPrice: getCartTotal()
        }

        setOrder([...order, orderToAdd]);
        setCartProducts([]);
        setCheckoutSuccess(true);

        setTimeout(() => {
            closeCheckoutSideMenu();
            setCheckoutSuccess(false);
            setSearchByTitle(null);
            setSearchByCategory(null);
        }, 2000);
    }

    return (
        <>
            <aside
                className={`${isCheckoutSideMenuOpen ? 'translate-x-0' : 'translate-x-full'} checkout-side-menu fixed right-0 top-0 h-full w-full sm:w-96 bg-white shadow-2xl transition-transform duration-300 ease-in-out z-50 flex flex-col`}>
                <div className='flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50'>
                    <div>
                        <h2 className='font-bold text-xl text-gray-900'>购物车</h2>
                        {cartProducts.length > 0 && (
                            <p className='text-sm text-gray-500 mt-1'>共 {getTotalItems()} 件商品</p>
                        )}
                    </div>
                    <button
                        onClick={() => { closeCheckoutSideMenu() }}
                        className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-gray-600">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {checkoutSuccess ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-8">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10 text-green-500">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">结算成功！</h3>
                        <p className="text-gray-500 text-center">订单已生成，正在跳转...</p>
                    </div>
                ) : cartProducts.length > 0 ? (
                    <>
                        <div className='flex-1 overflow-y-auto p-4 bg-gray-50'>
                            {
                                cartProducts.map(product => (
                                    <OrderCard
                                        key={product.id}
                                        id={product.id}
                                        title={product.title}
                                        imageUrl={product.image}
                                        price={product.price}
                                        quantity={product.quantity}
                                        handleDelete={handleDelete}
                                        handleQuantityChange={handleQuantityChange}
                                    />
                                ))
                            }
                        </div>
                        <div className='p-6 bg-white border-t border-gray-200 shadow-inner'>
                            <div className="mb-4 p-4 bg-gray-50 rounded-xl">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-gray-600">商品总数</span>
                                    <span className="font-medium text-gray-800">{getTotalItems()} 件</span>
                                </div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-gray-600">商品种类</span>
                                    <span className="font-medium text-gray-800">{cartProducts.length} 种</span>
                                </div>
                                <div className="h-px bg-gray-200 my-3"></div>
                                <div className="flex justify-between items-center">
                                    <span className="text-lg font-medium text-gray-800">应付总额</span>
                                    <span className="text-2xl font-bold text-gray-900">${getCartTotal().toFixed(2)}</span>
                                </div>
                            </div>
                            <Link to='/my-orders/last'>
                                <button
                                    className='w-full py-4 bg-black text-white font-semibold text-lg rounded-xl hover:bg-gray-800 active:scale-[0.98] transition-all duration-200 shadow-lg hover:shadow-xl'
                                    onClick={() => handleCheckout()}
                                >
                                    立即结算
                                </button>
                            </Link>
                            <button
                                className='w-full mt-3 py-3 bg-white text-gray-700 font-medium rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors'
                                onClick={() => closeCheckoutSideMenu()}
                            >
                                继续购物
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-8">
                        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-gray-400">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">购物车是空的</h3>
                        <p className="text-gray-500 text-center mb-6">快去挑选心仪的商品吧</p>
                        <button
                            className='px-8 py-3 bg-black text-white font-medium rounded-xl hover:bg-gray-800 transition-colors'
                            onClick={() => closeCheckoutSideMenu()}
                        >
                            去逛逛
                        </button>
                    </div>
                )}
            </aside>

            {deleteConfirm && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[60]">
                    <div className="bg-white rounded-2xl p-6 m-4 max-w-sm w-full shadow-2xl">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-red-500">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">确认删除</h3>
                            <p className="text-gray-500 mb-6">确定要将此商品从购物车中移除吗？</p>
                            <div className="flex gap-3">
                                <button
                                    onClick={cancelDelete}
                                    className="flex-1 py-3 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors"
                                >
                                    取消
                                </button>
                                <button
                                    onClick={confirmDelete}
                                    className="flex-1 py-3 bg-red-500 text-white font-medium rounded-xl hover:bg-red-600 transition-colors"
                                >
                                    确认删除
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
};

export { CheckoutSideMenu };
