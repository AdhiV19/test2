import React, { useState } from 'react'

function Simple() {
    const [count, setCount] = useState(0);

    function increase() {
        setCount(count + 1);
    }
    function decrease() {
        setCount(count - 1);
    }
    function reset() {
        setCount(0);
    }
    return (
        <>
            <div className="container mt-2 d-flex justify-content-center ">
                <div className="card w-50">
                    <div className="card-body">



                    <h2 className='d-flex justify-content-center'>Count:{count}</h2>
                    <div className='d-flex justify-content-center gap-4'>
                        <button onClick={() => setCount(count + 1)}>Increase</button>
                        <button onClick={() => setCount(0)}>Reset</button>
                        <button onClick={() => setCount(count - 1)}>Decrease</button>
                    </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Simple

