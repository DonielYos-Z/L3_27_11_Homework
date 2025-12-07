import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import PhoneItem from '../components/PhoneItem';

export default function Phones() {
    const [list, setList] = useState([])
    const inputRef = useRef()
    const nav = useNavigate()
    const [query] = useSearchParams()

    useEffect(() => {
        doApi()
    }, [query])

    const doApi = async () => {
        const queryS = query.get("s") || "iPhone"
        const url = "https://monkeys.co.il/api2/phones/search.php?s=" + queryS
        try {
            const resp = await axios.get(url)
            console.log(resp.data)
            if (resp.data[0]) {
                setList(resp.data)
            }
        }
        catch (err) {
            console.log(err)
        }

    }

    const onSub = (e) => {
        e.preventDefault()
        console.log(inputRef.current.value)
        nav("/phones?s=" + inputRef.current.value)
    }

    return (
        <div className='container'>
            <h1>Phones list:</h1>
            <form onSubmit={onSub} className='col-lg-6 d-flex my-3'>
                <input ref={inputRef} placeholder='Search for phones/cpu/gpu...' className='form-control' type="search" />
                <button className='btn btn-info'>Search</button>
            </form>
            <div className='row'>
                {list.map(item => {
                    return (
                        <PhoneItem key={item.id} item={item} />
                    )
                })}
            </div>
        </div>
    )
}
