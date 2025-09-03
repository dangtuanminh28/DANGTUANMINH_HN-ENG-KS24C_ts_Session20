import React, { useEffect, useState } from 'react'

export default function Bai4() {
    const [name, setName] = useState("");

    useEffect(() => {
        if (name) {
            document.title = `Xin chào, ${name}!`;
        } else {
            document.title = "Chào mừng bạn đến với trang của chúng tôi!";
        }
    }, [name]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
    };

    return (
        <div>
            <h2>Chào mừng bạn đến với trang của chúng tôi!</h2>
            <input
                type="text"
                placeholder="Nhập tên của bạn"
                onChange={handleChange}
                value={name}
            />
            <div>
                <p>Tiêu đề trang sẽ được thay đổi khi nhập</p>
            </div>
        </div>
    );
}