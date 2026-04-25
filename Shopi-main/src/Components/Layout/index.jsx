const Layout = ({ children }) => {
    return(
        <div className='min-h-screen bg-gray-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8'>
            <div className='max-w-7xl mx-auto'>
                { children }
            </div>
        </div>
    );
}

export { Layout };
