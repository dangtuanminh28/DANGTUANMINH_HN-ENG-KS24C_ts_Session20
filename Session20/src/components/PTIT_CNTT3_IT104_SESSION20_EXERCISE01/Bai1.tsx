import { useState } from 'react'

export default function Bai1() {
    const [input, setInput] = useState("");
    return (
        <div>
            <h2>Kiểm tra độ dài nhập vào</h2>
            <input type="text"
                placeholder='Nhập vào đây'
                onChange={(e) => setInput(e.target.value)}
                value={input} />
            <br />
            {input.length < 5 && (<div style={{ color: 'red', background: '#ffe6e6' }}><p>Chuỗi nhập vào dài hơn 5 ký tự!</p></div>)}
        </div>
    )
}
