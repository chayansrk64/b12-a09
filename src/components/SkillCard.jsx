import React from "react";
import { Link } from "react-router";
import { FaStar } from "react-icons/fa6";

// {
//     "id": 2,
//     "skillName": "Bengali-English Language Exchange",
//     "providerName": "Labiba Rahman",
//     "providerEmail": "labiba@skillswap.com",
//     "price": 10,
//     "rating": 4.9,
//     "slotsAvailable": 6,
//     "description": "Join Labiba for a dynamic Bengali-English language exchange experience. This course is ideal for learners who want to improve conversational fluency while sharing cultural insights. Each session is structured to allow equal time for both languages, encouraging mutual learning and respectful dialogue. You’ll practice pronunciation, idioms, and real-life scenarios like greetings, storytelling, and everyday conversations. Labiba creates a warm, inclusive environment where learners feel supported and inspired. Whether you're a Bengali speaker wanting to improve your English or an English speaker curious about Bengali, this exchange fosters meaningful connections and linguistic growth. Perfect for students, travelers, and language enthusiasts!",
//     "image": "https://i.postimg.cc/4yYtZJ1x/bengali-english.png",
//     "category": "Language"
// }

const SkillCard = ({ skill }) => {
  const {skillId, image, skillName, rating, price } = skill;
  return <div>
            <div className="card bg-base-100 shadow-sm" data-aos="fade-up">
            <figure>
                <img
                className="p-4 rounded"
                src={image}
                alt="image" />
            </figure>
            <div className="card-body">
                <h2 className="card-title text-xl font-semibold">{skillName}</h2>
                 <div className="flex justify-between text-lg">
                    <span className="font-semibold">Price: ${price}</span>
                    <span className="flex items-center gap-1 font-semibold">
                        <FaStar fill="yellow"/>
                        <FaStar fill="yellow"/>
                        <FaStar fill="yellow"/>
                        <FaStar fill="yellow"/>
                        {rating}
                    </span>
                 </div>
                <div className="card-actions">
                <Link to={`/skills-details/${skillId}`} className="btn bg-[#1d4854] w-full text-white">View Details</Link>
                </div>
            </div>
            </div>
     </div>;
};

export default SkillCard;
