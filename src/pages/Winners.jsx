const Winners = () => {
  return (
    <div className="p-8 bg-[#f8f6f3] text-[#3c3c3c]">
      <h2 className="text-3xl font-bold mb-6 text-[#9b8d6b]">Past Winners</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((id) => (
          <div
            key={id}
            className="border border-[#e4e1dc] rounded-xl p-4 bg-white shadow-md hover:shadow-xl transition duration-300"
          >
            <img
              src={`https://via.placeholder.com/400x250?text=Winner+${id}`}
              alt={`Winner ${id}`}
              className="w-full h-48 object-cover rounded-md"
            />
            <h3 className="mt-4 font-semibold text-lg text-[#5a5343]">
              Winner #{id}
            </h3>
            <p className="text-sm text-[#6c6656] mt-1 italic">
              "Beautiful capture of emotion and light."
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Winners;
