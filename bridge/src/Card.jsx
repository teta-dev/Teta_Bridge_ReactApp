function Card() {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-sm mx-auto mt-10">
      
      <h2 className="text-2xl font-bold text-gray-800">
        Teta Joyeuse
      </h2>

      <p className="text-gray-600 mt-3">
        This exercise helped me understand how React and Tailwind work together. It was challenging but rewarding.
      </p>

      <span className="inline-block mt-4 px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded-full">
        Tailwind Setup
      </span>

      <p className="text-sm text-gray-400 mt-4">
        31 March 2026
      </p>
    </div>
  );
}

export default Card;