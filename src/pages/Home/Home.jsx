import React, { Suspense } from 'react';
import Banner from '../../components/Banner';
import Skills from '../../components/Skills';

const skillsPromise = fetch('skills.json').then(res => res.json())

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <Suspense fallback={<span className="loading loading-spinner text-warning"></span>}>
                <Skills skillsPromise={skillsPromise}></Skills>
            </Suspense>
        </div>
    );
};

export default Home;