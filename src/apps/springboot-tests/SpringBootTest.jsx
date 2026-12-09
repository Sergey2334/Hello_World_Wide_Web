import React from "react";
import axios from "axios";

export function SpringBootTest() {
    const [text, setText] = React.useState('');
    const [reply, setReply] = React.useState('');

    const sendToSpring = () => {
        // Automatically builds: http://localhost:8989/get-name-custom?name=yourText
        axios.post('http://localhost:8989/get-name-custom', null, {
            params: { name: text }
        })
            .then((response) => {
                setReply(response.data);
            })
            .catch((error) => {
                console.error("Error:", error);
            });
    };

    return (
        <>
            Spring Boot Test :D

            <div>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <br />
                <button onClick={sendToSpring}>Send</button>
                <button onClick={() => { setText(''); setReply(''); }}>Reset</button>
            </div>

            {reply &&   <div>Server replied:
                            <p style={{ color: 'Green' , fontWeight: 'bold' , fontSize: '30px' }}>
                                {reply}
                            </p>
                        </div>}
        </>
    );
}