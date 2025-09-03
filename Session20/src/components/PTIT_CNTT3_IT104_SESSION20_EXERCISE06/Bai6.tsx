import React, { useState } from 'react'
import './style.css'

export default function Bai6() {
    const [show, setShow] = useState(false);

    return (
        <div>
            <h2>Ứng dụng React với Modal và Focus Input</h2>
            <button style={{backgroundColor:'green', color:'white'}} onClick={() => setShow(true)}>Mở Modal</button>

            {show ? (
                <div className="modal">
                    <div className="modal-body">
                        <h3>Đăng nhập</h3>
                        <input type="text" placeholder='Nhập tên người dùng' /> <br />
                        <button style={{backgroundColor:'red', color:'white'}} onClick={() => setShow(false)}>Đóng</button>
                    </div>
                </div>
            ) : null}
        </div>
    );
}