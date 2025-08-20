import Image from "next/image";
import money from "./images/money.png";
import MoneyShare from "@/components/moneyShare";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="shadow-2xl rounded-xl p-8 w-full max-w-xl">
        <h1 className="text-3xl font-bold text-center text-blue-800">
          Money Share Calculator
        </h1>
        <h3 className="text-3xl font-bold text-center text-blue-800 mt-4">
          คํานวณการแบ่งเงิน
        </h3>
        <Image
          src={money}
          alt="Money Share Calculator"
          className="mx-auto mt-4 mb-4"
          width={120}
          height={120}
        />
        <MoneyShare />
      </div>
      <footer className="mt-5 text-gray-600 text-center mb-5">
        <p>© 2025 Money Share Calculator</p>
        <p> Developed by Thanakorn</p>
      </footer>
    </div>
  );
}
