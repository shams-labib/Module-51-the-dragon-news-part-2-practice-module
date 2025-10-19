import React, { useEffect, useState } from 'react';
import { Link, useLoaderData, useParams } from 'react-router';

const ReadCard = () => {
        const [item, setItem] = useState([])
        const data = useLoaderData()
        const {id} = useParams();

        useEffect(()=>{
            const filtered = data.find(user => user.id === id);
            setItem(filtered)
        },[data, id]);

    return (
        <div>
            <p className='text-xl font-semibold'>Details News</p>
            <div className='p-5 shadow-md rounded-xl w-[900px] h-[1000px]'>
                <img className='rounded-xl w-full h-[450px]' src={item.image_url} alt="" />
            <p>{item.details}</p>

            <Link to={`/category/${item.category_id}`} className='btn btn-secondary mt-7'> Back to home</Link>
            </div>
        </div>
    );
};

export default ReadCard;