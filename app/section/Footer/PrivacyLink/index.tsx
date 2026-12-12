"use client";

export default function PrivacyLink() {
  const donnee = [
    "Privacy Notice",
    "Vehicle Data Privacy",
    "Legal Terms and Conditions",
    "SMS Terms and Conditions",
    "Your Privacy Choices Your Privacy Choices",
    "Prop 65 Info",
    "HOW TO DISCONNECT REMOTE VEHICLE ACCESS"
  ];
  return (
    <div>
      <ul className="flex flex-wrap justify-center items-center">
        {donnee.map((item, index) => (
          <a
          href="#"
            key={index}
            className="text-[12px] text-blue-600 px-2 underline border-r border-gray-400 last:border-r-0"
          >
            {item}
          </a>
        ))}
      </ul>
    </div>
  );
}
