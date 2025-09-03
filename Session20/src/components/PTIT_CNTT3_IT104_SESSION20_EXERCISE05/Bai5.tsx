import React, { useEffect, useState } from 'react'

export default function Bai5() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCount(count => count + 1);
        }, 1000);

        return () => {
            clearInterval(timer);
        };
    }, []);

    return (
        <div>
            <p>Time: {count} giây</p>
        </div>
    )
}