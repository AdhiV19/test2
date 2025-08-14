import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Api() {
    const [data, setData] = useState([]);

    async function api() {
        const d = await axios.get("https://jsonplaceholder.typicode.com/posts");
        setData(d.data);
    }
    useEffect(() => {
        api();
    }, [])

    return (
        <>
            <div className="container my-3">
                <div className="card">
                    <div className='card-header'>
                        <h4>Api to table</h4>
                    </div>
                    <div className='card-body'>
                        <table className='table table-bordered table-responsive table-hover'>
                            <thead>
                                <tr>
                                    <td>ID</td>
                                    <td>Title</td>
                                    <td>Body</td>
                                </tr>
                            </thead>
                            <tbody>
                                {data.map((a, key) => {
                                    return <tr key={key}>
                                        <td>{a.id}</td>
                                        <td>{a.title}</td>
                                        <td>{a.body}</td>
                                    </tr>
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Api