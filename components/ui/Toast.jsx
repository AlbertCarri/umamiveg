"use client";

export function Toast({message}) {
  return (
    <div className="fixed w-72 h-28 text-2xl top-48 right-1/2 bg-red-900 text-white px-6 py-3 translate-x-1/2 rounded-lg shadow-lg animate-slide-in">
      {message}
    </div>
  );
}
