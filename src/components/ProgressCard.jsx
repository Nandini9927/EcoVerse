function ProgressCard() {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 mt-8">

      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Weekly Progress</h2>

        <span className="text-green-600 font-semibold">
          82%
        </span>
      </div>

      <div className="mt-8 h-4 bg-gray-200 rounded-full">

        <div className="h-4 bg-green-600 rounded-full w-[82%]"></div>

      </div>

      <p className="mt-5 text-gray-500">
        Great job! You're on track to complete this week's sustainability goals.
      </p>

    </div>
  );
}

export default ProgressCard;