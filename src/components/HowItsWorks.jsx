import React from 'react';
import { MdOutlineSettingsInputComponent } from 'react-icons/md';

const HowItsWorks = () => {
    return (
        <div className='my-10 bg-gray-50'>
            <h3 className='text-2xl font-semibold my-10'>How It's Works!</h3>

            <div className='max-w-[1240px] mx-auto'>

                <div className="flex flex-col md:flex-row justify-center gap-6">
                    <div className="" data-aos="fade-left">
                        <img 
                        className='shadow-2xl rounded-xl'
                        src="https://www.shutterstock.com/image-photo/young-busy-asian-business-man-600nw-2312753607.jpg" alt="" />
                    </div>

                    <div className="divider lg:divider-horizontal">
                        <MdOutlineSettingsInputComponent fill='orange' size={64} className='bg-yellow-300 p-2 rounded-full' />
                    </div>

                    <div className="w-full md:w-1/2 flex flex-col justify-center gap-6" data-aos="fade-right">
                        <div>
                            <h3 className='text-xl font-semibold pb-3'>Discover Your Perfect Course</h3>
                            <p className='text-gray-500 font-semibold border-s-2 ps-4'>Start by choosing your target language and preferred learning style — whether it’s conversational, grammar-focused, or cultural immersion. Our platform matches you with experienced tutors and curated materials that fit your goals, ensuring a personalized learning path that keeps you motivated from day one.</p>
                        </div>
                        <div>
                            <h3 className='text-xl font-semibold pb-3'>Learn Through Real Conversations</h3>
                            <p className='text-gray-500 font-semibold border-s-2 ps-4'>Practice makes progress! Engage in live sessions with native speakers who guide you through real-life dialogues, pronunciation, and everyday vocabulary. Interactive lessons and instant feedback help you build fluency naturally, boosting your confidence to speak effortlessly in real-world situations.</p>
                        </div>
                        <div>
                            <h3 className='text-xl font-semibold pb-3'>Track Progress and Stay Motivated</h3>
                            <p className='text-gray-500 font-semibold border-s-2 ps-4'>Monitor your improvement with progress dashboards, skill-based quizzes, and weekly challenges. Set learning goals, celebrate milestones, and earn achievements that make language learning fun and rewarding. Our continuous feedback system ensures steady growth at your own pace — no pressure, just progress.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HowItsWorks;