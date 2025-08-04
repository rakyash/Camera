const Contest = () => {
  return (
    <div className="p-8 max-w-3xl mx-auto bg-white rounded-2xl shadow-md">
      <h2 className="text-3xl font-bold mb-4 text-blue-700">Current Contest</h2>
      <p className="text-gray-700 mb-4 leading-relaxed">
        Submit your best photographs to stand a chance to win exciting prizes.
        The theme for this month is <strong>“Nature’s Beauty.”</strong>
      </p>
      <ul className="list-disc pl-5 text-gray-600 space-y-2">
        <li>
          📅 Submission deadline:{" "}
          <span className="font-medium text-gray-800">August 31, 2025</span>
        </li>
        <li>📸 Each participant can upload up to 3 photos</li>
        <li>🖼️ Photos must be original and high resolution</li>
      </ul>
    </div>
  );
};
export default Contest;
