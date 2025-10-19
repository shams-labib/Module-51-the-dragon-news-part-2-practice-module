import React from 'react';
import Header from '../components/Header/Header';
import RightAside from '../layout/Aside/RightAside/RightAside';
import ReadCard from './ReadCard';

const Readmore = () => {
    return (
        <div>
           <header className='w-11/12 mx-auto py-4'>
            <Header></Header>
           </header>

           <main className='grid grid-cols-12 gap-5 w-11/12 mx-auto'>
            <section className='col-span-9'>
             <ReadCard></ReadCard>
            </section>
            <aside className='col-span-3'>
                <RightAside></RightAside>
            </aside>
           </main>
        </div>
    );
};

export default Readmore;