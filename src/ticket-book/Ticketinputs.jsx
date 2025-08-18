
import React from "react";

const Ticketinputs = ({ type = "text", placeholder, name, value, onChange }) => {
  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full rounded-sm bg-zinc-50 p-2 
                 focus:outline-none focus:ring-0 focus:border-transparent"
    />
  );
};

export default Ticketinputs;
