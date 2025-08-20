"use client";
export default function MoneyShare() {
  return (
    <div>
      <h3 className="font-bold text-xl text-gray-800">จำนวนเงิน</h3>
      <input
        type="number"
        id="amount"
        min={0}
        placeholder="ป้อนจํานวนเงิน"
        className="border-gray-300 border w-full p-4 mt-2 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
      />
      <h3 className="font-bold text-xl text-gray-800 mt-4">จำนวนคน</h3>
      <input
        type="number"
        id="person"
        min={0}
        placeholder="ป้อนจํานวนคน"
        className="border-gray-300 border w-full p-4 mt-2 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
      />
      <button className="bg-blue-700 hover:bg-blue-500 text-xl text-white font-bold py-2 px-4 rounded mt-4 w-full h-12">
        คํานวณ
      </button>
      <button className="bg-red-700 hover:bg-red-500 text-xl text-white font-bold py-2 px-4 rounded mt-4 w-full h-12">
        ล้างข้อมูล
      </button>
      <div className="mt-4 p-4 text-center font-bold text-xl">
        <h3>
          หารกันคนละ
          <span id="result" className="text-red-500 text-3xl text-bold">
            {" "}
            0.00{" "}
          </span>
          บาท
        </h3>
      </div>
    </div>
  );
}
