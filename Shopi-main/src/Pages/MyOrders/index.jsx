import { useContext } from "react"
import { Link } from "react-router-dom"
import { ShoppingCarContext } from "../../Context"
import { Layout } from "../../Components/Layout"
import { OrdersCard } from "../../Components/OrdersCard"

function MyOrders() {
  const { order } = useContext(ShoppingCarContext)

  return (
    <>
      <Layout>
        <div className="w-full max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">我的订单</h1>
            {order.length > 0 && (
              <p className="text-gray-500">共 {order.length} 个订单</p>
            )}
          </div>

          {order.length > 0 ? (
            <div className="space-y-4">
              {
                order.map((orderItem, index) =>
                (
                  <Link key={orderItem.id || index} to={`/my-orders/${index}`}>
                    <OrdersCard
                      date={orderItem.date}
                      time={orderItem.time}
                      totalPrice={orderItem.totalPrice}
                      totalProducts={orderItem.totalProducts}
                      index={index}
                    />
                  </Link>
                )
                )
              }
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-gray-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">暂无订单</h3>
              <p className="text-gray-500 text-center mb-6">快去挑选心仪的商品吧</p>
              <Link
                to='/'
                className="px-8 py-3 bg-black text-white font-medium rounded-xl hover:bg-gray-800 transition-colors"
              >
                去逛逛
              </Link>
            </div>
          )}
        </div>
      </Layout>
    </>
  )
}

export { MyOrders }
