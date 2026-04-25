import { useContext } from "react"
import { Link, useParams, useLocation } from "react-router-dom"
import { ShoppingCarContext } from "../../Context";
import { Layout } from "../../Components/Layout"
import { OrderCard } from "../../Components/OrderCard";

function MyOrder() {
  const { order } = useContext(ShoppingCarContext);
  const { index: indexParam } = useParams();
  const location = useLocation();

  let numericIndex = -1;
  
  if (location.pathname === '/my-orders/last' || indexParam === 'last') {
    numericIndex = order.length - 1;
  } else if (indexParam !== undefined && indexParam !== null) {
    const parsed = parseInt(indexParam, 10);
    if (!isNaN(parsed) && parsed >= 0) {
      numericIndex = parsed;
    }
  }

  if (numericIndex < 0 && order.length > 0) {
    numericIndex = order.length - 1;
  }

  const orderItem = (numericIndex >= 0 && numericIndex < order.length) 
    ? order[numericIndex] 
    : undefined;

  const getOrderTotal = () => {
    if (!orderItem?.products) return 0;
    return orderItem.products.reduce((total, product) => total + (product.price * (product.quantity || 1)), 0);
  };

  const getTotalItems = () => {
    if (!orderItem?.products) return 0;
    return orderItem.products.reduce((count, product) => count + (product.quantity || 1), 0);
  };

  return (
    <>
      <Layout>
        <div className="w-full max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Link to='/my-orders' className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-gray-700">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                </svg>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">订单详情</h1>
                {orderItem && (
                  <p className="text-gray-500 text-sm">订单 #{String(numericIndex + 1).padStart(4, '0')}</p>
                )}
              </div>
            </div>
            {orderItem && (
              <div className="inline-flex items-center gap-1.5 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
                已完成
              </div>
            )}
          </div>

          {orderItem ? (
            <>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">订单信息</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">下单日期</p>
                    <p className="font-medium text-gray-800">{orderItem.date || '未知'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">下单时间</p>
                    <p className="font-medium text-gray-800">{orderItem.time || '未知'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">商品总数</p>
                    <p className="font-medium text-gray-800">{getTotalItems()} 件</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">商品种类</p>
                    <p className="font-medium text-gray-800">{orderItem.products?.length || 0} 种</p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">商品明细</h3>
                <div className="space-y-3">
                  {
                    orderItem.products?.map((product, idx) => (
                      <OrderCard
                        key={product.id || idx}
                        id={product.id}
                        title={product.title}
                        imageUrl={product.image}
                        price={product.price}
                        quantity={product.quantity || 1}
                      />
                    ))
                  }
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">商品总价</span>
                    <span className="font-medium text-gray-800">${getOrderTotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">运费</span>
                    <span className="font-medium text-green-600">免运费</span>
                  </div>
                  <div className="h-px bg-gray-200 my-2"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900">应付总额</span>
                    <span className="text-2xl font-bold text-gray-900">${getOrderTotal().toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-gray-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {order.length === 0 ? '暂无订单' : '订单不存在'}
              </h3>
              <p className="text-gray-500 text-center mb-6">
                {order.length === 0 
                  ? '快去购物生成订单吧' 
                  : `当前路径: ${location.pathname}，订单总数: ${order.length}`
                }
              </p>
              <div className="flex gap-3">
                {order.length > 0 && (
                  <Link
                    to={`/my-orders/${order.length - 1}`}
                    className="px-6 py-3 bg-black text-white font-medium rounded-xl hover:bg-gray-800 transition-colors"
                  >
                    查看最新订单
                  </Link>
                )}
                <Link
                  to='/my-orders'
                  className="px-6 py-3 bg-white text-gray-700 font-medium rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors"
                >
                  返回订单列表
                </Link>
              </div>
            </div>
          )}
        </div>
      </Layout>
    </>
  )
}

export { MyOrder }
