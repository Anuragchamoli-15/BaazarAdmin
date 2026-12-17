function Home() {
  return (
    <>
      <div className="w-full min-h-screen bg-[#F8F5E9]">
        {/* Dashboard Header */}
        <div className="flex flex-wrap gap-4 justify-between items-center p-4 bg-black text-white">
          <div>
            <h1 className="text-2xl font-bold">
              Dashboard <span className="text-yellow-400">Panel</span>
            </h1>
            <p className="text-sm text-gray-300">
              Aaj nagad <span className="text-yellow-400">Kal udhar</span>
            </p>
          </div>

          <div className="text-sm text-gray-300">
            Baazar ki dekhbhal aapki jimmedari hai...
          </div>
        </div>

        {/* Main Content */}
        <div className="p-4 md:p-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-xl border-l-4 border-yellow-400 shadow-sm">
              <p className="text-gray-500 text-sm">Total Sales</p>
              <h2 className="text-2xl font-bold mt-2">₹12,000</h2>
              <p className="text-green-600 text-sm mt-2">+12% this month</p>
            </div>

            <div className="bg-white p-5 rounded-xl border-l-4 border-black shadow-sm">
              <p className="text-gray-500 text-sm">Total Orders</p>
              <h2 className="text-2xl font-bold mt-2">250</h2>
              <p className="text-gray-500 text-sm mt-2">This month</p>
            </div>

            <div className="bg-white p-5 rounded-xl border-l-4 border-yellow-400 shadow-sm">
              <p className="text-gray-500 text-sm">Total Products</p>
              <h2 className="text-2xl font-bold mt-2">120</h2>
              <p className="text-gray-500 text-sm mt-2">Available products</p>
            </div>

            <div className="bg-white p-5 rounded-xl border-l-4 border-black shadow-sm">
              <p className="text-gray-500 text-sm">Total Customers</p>
              <h2 className="text-2xl font-bold mt-2">180</h2>
              <p className="text-gray-500 text-sm mt-2">Registered customers</p>
            </div>
          </div>

          {/* Sales Overview */}
          <div className="bg-white rounded-xl shadow-sm p-5 mt-6">
            <div className="flex justify-between items-center flex-wrap gap-3">
              <div>
                <h2 className="text-xl font-bold">Sales Overview</h2>
                <p className="text-sm text-gray-500">Your sales summary</p>
              </div>

              <select className="border border-gray-300 rounded-lg p-2 outline-none">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>This Year</option>
              </select>
            </div>

            <div className="mt-6 flex justify-between items-end gap-3 h-40 border-b border-gray-200">
              {[40, 65, 45, 85, 55, 95, 70].map((height, index) => (
                <div
                  key={index}
                  className="flex-1 flex flex-col justify-end items-center h-full"
                >
                  <div
                    style={{ height: `${height}%` }}
                    className="w-full max-w-12 bg-yellow-400 rounded-t-md hover:bg-black transition"
                  ></div>
                </div>
              ))}
            </div>

            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-white rounded-xl shadow-sm p-5 mt-6">
            <h2 className="text-xl font-bold mb-4">Recent Orders</h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[500px]">
                <thead>
                  <tr className="border-b bg-gray-100 text-gray-600 text-sm">
                    <th className="p-3">Order ID</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>

                <tbody>
                  <tr className="border-b">
                    <td className="p-3">#1001</td>
                    <td className="p-3">Rahul</td>
                    <td className="p-3">₹1200</td>
                    <td className="p-3">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                        Delivered
                      </span>
                    </td>
                  </tr>

                  <tr className="border-b">
                    <td className="p-3">#1002</td>
                    <td className="p-3">Aman</td>
                    <td className="p-3">₹800</td>
                    <td className="p-3">
                      <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs">
                        Pending
                      </span>
                    </td>
                  </tr>

                  <tr className="border-b">
                    <td className="p-3">#1003</td>
                    <td className="p-3">Mohit</td>
                    <td className="p-3">₹1500</td>
                    <td className="p-3">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs">
                        Processing
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
