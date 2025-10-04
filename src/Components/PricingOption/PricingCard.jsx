import React from "react";

const PricingCard = ({ pricing }) => {
  console.log(pricing);
  return (
    <div className="border-2 bg-amber-600 p-4 rounded-2xl">
      {/* Card header */}
      <div>
        <h1 className="text-7xl">{pricing.title} </h1>
        <h4>{pricing.price}</h4>
        <p>{pricing.description}</p>
      </div>
      <button className="btn w-full">Wide</button>
    </div>
  );
};

export default PricingCard;
