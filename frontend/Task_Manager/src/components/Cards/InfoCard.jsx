import React from 'react';

const InfoCard = ({ icon, label, value, color }) => {
  return (
    <div className="flex items-center gap-3">
        <div className={`w-2 md:w-2 h-3 md:h-5 ${color} rounded-full`}></div>

        <p className="text-xs md:text-[18px] text-gray-500 flex items-center">
            <span className="text-sm mr-1 md:text-[18px] text-black font-semibold">{value}</span>{label}
        </p>
    </div>
  )
}

export default InfoCard;