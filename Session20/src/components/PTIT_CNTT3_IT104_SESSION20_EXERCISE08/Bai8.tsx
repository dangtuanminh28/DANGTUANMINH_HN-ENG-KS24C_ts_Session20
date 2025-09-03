import React, { useReducer } from "react";

type State = {
    name: string;
    email: string;
};

type Action = {
    type: string;
    file: string;
    value: string;
};

const initialState: State = {
    name: "",
    email: "",
};

const reducer = (state: State, action: Action): State => {
    if (action.type === "UPDATE") {
        return {
            ...state,
            [action.file]: action.value,
        };
    }
    return state;
};

export default function UserForm() {
    const [state, dispatch] = useReducer(reducer, initialState);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({
            type: "UPDATE",
            file: e.target.name,
            value: e.target.value,
        });
    };

    return (
        <div>
            <h2>User information Form</h2>
            <form>
                <p>Tên</p>
                <input
                    type="text"
                    name="name"
                    placeholder="Nhập tên"
                    value={state.name}
                    onChange={handleChange}
                />
                <br />
                <p>Email</p>
                <input
                    type="email"
                    name="email"
                    placeholder="Nhập email"
                    value={state.email}
                    onChange={handleChange}
                />
            </form>

            <div style={{ marginTop: "20px", background: "#f8f9fa", padding: "10px" }}>
                <h2>Thông tin từ người dùng</h2>
                <p><strong>Tên:</strong> {state.name ? state.name : "(Chưa nhập)"}</p>
                <p><strong>Email:</strong> {state.email ? state.email : "(Chưa nhập)"}</p>
            </div>
        </div>
    );
}