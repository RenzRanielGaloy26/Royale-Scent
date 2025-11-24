const DeliveryTimeline = ({ status }) => {
  const steps = ["ordered", "packed", "delivery", "received"];
  const normalizedStatus = status.toLowerCase();
  const statusIndex = steps.indexOf(normalizedStatus);

  return (
    <div className="flex justify-between w-full max-w-xl mx-auto mt-6 relative">
      <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-300 -z-10"></div>
      {steps.map((step, i) => (
        <div key={step} className="flex flex-col items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${
              i <= statusIndex ? "bg-green-500" : "bg-gray-300"
            }`}
          >
            {i + 1}
          </div>
          <p
            className={`mt-2 text-sm ${
              i <= statusIndex ? "text-green-600 font-semibold" : "text-gray-400"
            }`}
          >
            {step}
          </p>
        </div>
      ))}
    </div>
  );
};
