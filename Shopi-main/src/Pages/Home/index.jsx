import { useContext, useState } from "react"
import { ShoppingCarContext } from "../../Context";
import { Layout } from "../../Components/Layout"
import { Card } from "../../Components/Card"
import { Loading } from "../Loading";
import { ProductDetail } from "../../Components/ProductDetail";

function Home() {
  const {
    setSearchByTitle,
    filteredItems,
    loading,
    sortBy,
    setSortBy,
    searchByTitle,
    searchByCategory
  } = useContext(ShoppingCarContext);

  const [localSearch, setLocalSearch] = useState(searchByTitle || '');

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearch(value);
    setSearchByTitle(value ? value : null);
  };

  const sortOptions = [
    { value: null, label: '默认排序' },
    { value: 'price-asc', label: '价格从低到高' },
    { value: 'price-desc', label: '价格从高到低' },
    { value: 'name', label: '名称排序' }
  ];

  const getCategoryName = () => {
    if (!searchByCategory) return '全部商品';
    switch (searchByCategory) {
      case "men's clothing": return '男装';
      case "women's clothing": return '女装';
      case 'electronics': return '电子产品';
      case 'jewelery': return '珠宝首饰';
      default: return searchByCategory;
    }
  };

  const renderView = () => {
    if (filteredItems?.length > 0) {
      return (
        filteredItems?.map(item => (
          <Card key={item.id} data={item} />
        ))
      )
    } else {
      return (
        <div className="col-span-full flex flex-col items-center justify-center py-20">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 text-gray-300 mb-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <p className="text-lg font-medium text-gray-600 mb-2">未找到相关商品</p>
          <p className="text-sm text-gray-400">请尝试其他关键词或筛选条件</p>
        </div>
      )
    }
  };

  return (
    <>
      <Layout>
        <div className="w-full max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{getCategoryName()}</h1>
            {filteredItems && filteredItems.length > 0 && (
              <p className="text-gray-500">共 {filteredItems.length} 件商品</p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
              <input
                type="text"
                placeholder="搜索商品名称..."
                value={localSearch}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 shadow-sm"
                onChange={handleSearchChange}
              />
              {localSearch && (
                <button
                  onClick={() => { setLocalSearch(''); setSearchByTitle(null); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            <div className="relative">
              <select
                value={sortBy || ''}
                onChange={(e) => setSortBy(e.target.value || null)}
                className="appearance-none w-full sm:w-40 pl-4 pr-10 py-3 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 shadow-sm cursor-pointer text-gray-700"
              >
                {sortOptions.map((option) => (
                  <option key={option.value || 'default'} value={option.value || ''}>
                    {option.label}
                  </option>
                ))}
              </select>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </div>
          </div>

          {!loading &&
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {renderView()}
            </div>
          }
          {loading &&
            <div className="flex items-center justify-center w-full h-[480px]">
              <Loading />
            </div>
          }
        </div>
        <ProductDetail />
      </Layout>
    </>
  )
}

export { Home }
