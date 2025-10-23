import React, { use } from 'react';
import SkillCard from './SkillCard';



const Skills = ({skillsPromise}) => {
    const skills = use(skillsPromise)
    // console.log(skills);
    return (
        <div className='max-w-[1280px] mx-auto my-4'>
            <h3 className='text-2xl font-semibold my-3'>Popular Skills</h3>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                {
                    skills.map(skill => <SkillCard key={skill.id} skill={skill}></SkillCard>)
                }
            </div>
        </div>
    );
};

export default Skills;