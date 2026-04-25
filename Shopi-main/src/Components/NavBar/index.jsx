import { NavLink, useLocation } from "react-router-dom";
import { ShoppingCarContext } from "../../Context";
import { useContext, useEffect, useState } from "react";

const NavBar = () => {
    const {
        setSearchByCategory,
        account,
        cartProducts,
        signOut,
        setSignOut,
        getCartCount,
        openCheckoutSideMenu
    } = useContext(ShoppingCarContext)
    const activeStyle = 'text-gray-900 font-medium';
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const signOutOfLocalStorage = localStorage.getItem('sign-out');
    const parsedSignOut = JSON.parse(signOutOfLocalStorage);
    const isUserSignOut = signOut || parsedSignOut;

    const accountInLocalStorage = localStorage.getItem('account')
    const parsedAccount = JSON.parse(accountInLocalStorage)

    const noAccountInLocalStorage = parsedAccount ? Object.keys(parsedAccount).length === 0 : true
    const noAccountInLocalState = account ? Object.keys(account).length === 0 : true
    const hasUserAnAccount = !noAccountInLocalStorage || !noAccountInLocalState

    const handleSignOut = () => {
        const stringifiedSignOut = JSON.stringify(true)
        localStorage.setItem('sign-out', stringifiedSignOut)
        setSignOut(true)
    }

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen)
    }

    const cartCount = getCartCount();

    const categories = [
        { label: '全部', value: null, path: '/' },
        { label: '男装', value: "men's clothing", path: '/men-clothes' },
        { label: '女装', value: "women's clothing", path: '/women-clothes' },
        { label: '电子产品', value: 'electronics', path: '/electronics' },
        { label: '珠宝首饰', value: 'jewelery', path: '/jewelery' }
    ];

    const renderView = () => {
        if (hasUserAnAccount && !isUserSignOut) {
            return (
                <>
                    <li className='text-gray-600 text-sm'>
                        {parsedAccount?.email}
                    </li>
                    <li>
                        <NavLink
                            to='/my-orders'
                            className={({ isActive }) => isActive ? activeStyle : 'text-gray-600 hover:text-gray-900 transition-colors'}>
                            我的订单
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to='/my-account'
                            className={({ isActive }) => isActive ? activeStyle : 'text-gray-600 hover:text-gray-900 transition-colors'}>
                            我的账户
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to='/sign-in'
                            className={({ isActive }) => isActive ? activeStyle : 'text-gray-600 hover:text-gray-900 transition-colors'}
                            onClick={() => handleSignOut()}>
                            退出登录
                        </NavLink>
                    </li>
                </>
            )
        } else {
            return (
                <li>
                    <NavLink
                        to="/sign-in"
                        className={({ isActive }) => isActive ? activeStyle : 'text-gray-600 hover:text-gray-900 transition-colors'}
                        onClick={() => handleSignOut()}>
                        登录
                    </NavLink>
                </li>
            )
        }
    }

    useEffect(() => {
        setIsMobileMenuOpen(false)
    }, [location]);

    return (
        <>
            <nav className="hidden lg:flex justify-between items-center fixed z-50 top-0 w-full py-4 px-8 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <ul className="flex items-center gap-6">
                    <li className="font-bold text-xl mr-4">
                        <NavLink to={`${isUserSignOut ? '/sign-in' : '/'}`} className="text-gray-900 hover:text-gray-700 transition-colors">
                            Shopi
                        </NavLink>
                    </li>
                    {categories.map((cat) => (
                        <li key={cat.path}>
                            <NavLink
                                to={cat.path}
                                onClick={() => setSearchByCategory(cat.value)}
                                className={({ isActive }) =>
                                    `text-sm py-1 px-3 rounded-full transition-all duration-200 ${
                                        isActive
                                            ? 'bg-gray-900 text-white font-medium'
                                            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                    }`
                                }>
                                {cat.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
                <ul className="flex items-center gap-5">
                    {renderView()}
                    <li className="relative">
                        <button
                            onClick={() => openCheckoutSideMenu()}
                            className="flex items-center gap-1 p-2 rounded-full hover:bg-gray-100 transition-colors group"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-700 group-hover:text-gray-900 transition-colors">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                            </svg>
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
                                    {cartCount > 99 ? '99+' : cartCount}
                                </span>
                            )}
                        </button>
                    </li>
                </ul>
            </nav>

            <nav className="flex lg:hidden fixed z-50 top-0 w-full bg-white/90 backdrop-blur-md py-4 px-6 justify-between items-center border-b border-gray-100">
                <div className="font-bold text-lg">
                    <NavLink to={`${isUserSignOut ? '/sign-in' : '/'}`} className="text-gray-900">
                        Shopi
                    </NavLink>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => openCheckoutSideMenu()}
                        className="relative p-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-700">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                        </svg>
                        {cartCount > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                                {cartCount > 99 ? '99+' : cartCount}
                            </span>
                        )}
                    </button>

                    <button
                        onClick={() => { toggleMobileMenu() }}
                        className="p-2"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-700">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>
                    </button>
                </div>
                {isMobileMenuOpen &&
                    <div className="bg-white w-full h-screen flex flex-col absolute top-full left-0 items-center justify-start pt-8">
                        <ul className="flex flex-col items-center justify-center pb-6 border-b border-gray-200 gap-4 text-base w-full px-8">
                            {categories.map((cat) => (
                                <li key={cat.path} className="w-full">
                                    <NavLink
                                        to={cat.path}
                                        onClick={() => setSearchByCategory(cat.value)}
                                        className={({ isActive }) =>
                                            `block py-3 px-4 rounded-lg text-center transition-all duration-200 ${
                                                isActive
                                                    ? 'bg-gray-900 text-white font-medium'
                                                    : 'text-gray-700 hover:bg-gray-100'
                                            }`
                                        }>
                                        {cat.label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                        <ul className="flex flex-col items-center gap-4 text-base mt-6 w-full px-8">
                            {renderView().map((item, index) => (
                                <li key={index} className="w-full text-center">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                }
            </nav>
        </>
    )
};

export { NavBar };
