import React from 'react';
import { useLoaderData, useParams } from 'react-router';

import { ToastContainer, toast } from 'react-toastify';

const SkillsDetails = () => {
    const skillsData = useLoaderData()
    const {id} = useParams()
    
    const skill = skillsData.find(s => s.skillId == parseInt(id))
    // console.log(skill);

    const handleBook = e => {
        e.preventDefault()
        toast("Submitted Successful!");
        e.target.reset()
    }

    return (
        <>

        <div className='max-w-7xl mx-auto'>
            <h3 className='text-3xl font-semibold my-3 p-3'>Skill Details</h3>
            <div className='flex flex-col items-center md:flex-row gap-5'>
                <div className='md:w-1/2'>
                    <img className='w-full' src={skill.image} alt="" />
                </div>
                <div className='p-3 md:w-1/2'>
                   <h3 className='text-3xl font-semibold my-3'>{skill.skillName}</h3>
                   <p>{skill.description}</p>
                   <div className='flex flex-col mt-5'>
                        <span className='text-xl'>Name:  {skill.providerName}</span>
                        <span className='text-lg'>Email:  {skill.providerEmail}</span>
                        <span className='text-lg'>slotsAvailable: {skill.slotsAvailable}</span>
                   </div>
                   <div className='flex gap-5'>
                     <span className='bg-yellow-100 text-yellow-700 px-3 py-1 rounded-2xl my-3'>Price: {skill.price}</span>
                     <span className='bg-yellow-100 text-yellow-700 px-3 py-1 rounded-2xl my-3'>Ratings: {skill.rating}</span>
                   </div>
                   <div className='mt-3'>
                     <span className='border rounded-4xl px-3 py-1'>{skill.category}</span>
                   </div>
                </div>
            </div>
        </div>

        {/* Book session */}
        <div className='border my-10 grid grid-cols-1 md:grid-cols-2 items-center  gap-10 max-w-7xl mx-auto'>
        <div className='md:w-1/2 my-10'>
            <form onSubmit={handleBook}>
            <fieldset className="fieldset p-4">
                <legend className="fieldset-legend text-3xl">Book Session</legend>

                <label className="label">Name</label>
                <input type="text" className="input w-full" placeholder="Name" />

                <label className="label">Email</label>
                <input type="email" className="input w-full" placeholder="Email" />

                <button className="btn btn-neutral mt-4">Book Session</button>
            </fieldset>
            </form>
        </div>
        <div className='md:w-1/2'>
            <img className='' src="https://img.freepik.com/free-vector/calendar-icon-white-background_1308-84634.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
        </div>
        </div>
        <ToastContainer></ToastContainer>
        </>
    );
};

export default SkillsDetails;