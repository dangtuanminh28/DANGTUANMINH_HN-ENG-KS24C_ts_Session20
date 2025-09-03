import React, { useState } from 'react'

export default function Bai2() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [submit, setSubmit] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (name === "name") {
            setName(value);
        }
        if (name === "email") {
            setEmail(value);
        }
    };

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setSubmit(true);
    };

    return (
        <div>
            <form>
                <h2>Thông tin từ người dùng</h2>
                <input
                    type="text"
                    placeholder="Nhập tên"
                    onChange={handleChange}
                    value={name}
                    name="name"
                /><br /><br />

                <input
                    type="email"
                    placeholder="Nhập email"
                    onChange={handleChange}
                    value={email}
                    name="email"
                /><br /><br />

                <button
                    style={{ backgroundColor: 'green', color: 'white', border: 'none' }}
                    onClick={handleClick}>Gửi</button>
            </form>

            {submit && (
                <div style={{ backgroundColor: '#e7f7e7', padding: '20px 30px', marginTop: '10px' }}>
                    <p>Tên: {name}</p>
                    <p>Email: {email}</p>
                </div>
            )}
        </div>
    )
}
