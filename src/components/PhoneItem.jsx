import React from 'react'
import { Link } from 'react-router-dom';
export default function PhoneItem({item}) {
    return (
        <div className='col-md-6 border p-2'>
            <h4>{item.name}</h4>
            <div>Score: {item.total_score}</div>
            <div>Price: {item.price}</div>
            <Link to={"/phones/info/"+item.id}>More info</Link>
        </div>
    )
}