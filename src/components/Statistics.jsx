import React from 'react';

const statsData = [
  { number: "1,926", label: "FINISHED SESSIONS" },
  { number: "3,279", label: "ENROLLED LEARNERS" },
  { number: "250", label: "ONLINE INSTRUCTORS" },
  { number: "100", label: "SATISFACTION RATE" },
];

const Statistics = () => {
    return (
        <div className='my-10'>
            <h3 className='text-xl font-semibold my-3'>Our Statistics</h3>
            <section className="bg-[#fdf9f3] py-16 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 text-center gap-10">
        {statsData.map((stat, index) => (
          <div key={index} className="flex flex-col items-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#ff4b57] mb-2">
              {stat.number}
            </h2>
            <p className="text-sm sm:text-base font-semibold text-[#0a0a2e] tracking-wide">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
        </div>
    );
};

export default Statistics;