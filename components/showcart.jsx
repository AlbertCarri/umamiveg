"use client";

import { useCart } from "@/app/context/cartContext";
import { useState } from "react";

export default function ShowCart({ setShowCartContent }) {
  const { items, updateQuantity, clearCart } = useCart();
  const [toast, setToast] = useState(false);

  const totalOrder = () => {
    return items.reduce((acc, i) => acc + i.amount * i.price, 0);
  };

  const whatsappOrder = () => {
    let text = "";
    let total = 0;
    items.forEach((word) => {
      text =
        text +
        ("*" +
          word.name +
          "* : cantidad:" +
          word.amount +
          " precio:$" +
          word.price * word.amount +
          "%0A");
      total = total + word.price * word.amount;
    });

    text = text + ("*TOTAL*: $" + total);
    if (total < 25000) {
      setToast(true);
      setTimeout(() => setToast(false), 2000);
    } else {
      window.open(
        `https://api.whatsapp.com/send?phone=543489693598&text=${text}`,
      );
      clearCart();
    }
  };

  const cancelCart = () => {
    return setShowCartContent(false);
  };
  return (
    <div className="fixed flex flex-col bg-gray-50 text-slate-900 md:text-base text-base text-nowrap md:w-1/2 w-11/12 rounded-xl md:p-4 p-2">
      {toast && (
        <p className="fixed right-1/2 translate-x-1/2 bg-red-800 text-2xl w-11/12 md:w-1/3 h-24 p-8 text-white rounded-xl animate-pulse">
          Compra mínima $25000
        </p>
      )}
      <table className="border-collapse border border-slate-500 w-full">
        <thead>
          <tr>
            <th className="border border-slate-600 w-3/5">Producto</th>
            <th className="border border-slate-600 w-1/5">Cantidad</th>
            <th className="border border-slate-600 w-1/5">Precio</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td className="border border-slate-700 text-wrap">{item.name}</td>
              <td className="border border-slate-700">
                <button
                  className="w-5 bg-slate-200 mr-4 rounded-xl"
                  onClick={() => updateQuantity(item.id, item.amount - 1)}
                >
                  -
                </button>
                {item.amount}
                <button
                  className="w-5 bg-slate-200 ml-4 rounded-xl"
                  onClick={() => updateQuantity(item.id, item.amount + 1)}
                >
                  +
                </button>
              </td>
              <td className="border border-slate-700">
                ${item.price * item.amount}
              </td>
            </tr>
          ))}
          <tr>
            <td className="border border-slate-700 text-wrap">TOTAL</td>
            <td></td>
            <td className="border border-slate-700 text-wrap">${totalOrder()}</td>
          </tr>
        </tbody>
      </table>
      <div>
        <button
          type="button"
          className="border border-solid border-gray-900 rounded-md md:w-1/4 w-1/3 mt-4 p-2"
          onClick={whatsappOrder}
        >
          Hacer pedido
        </button>
        <button
          type="button"
          className="border border-solid border-gray-900 rounded-md md:w-1/4 w-1/3 ml-4 p-2"
          onClick={cancelCart}
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
