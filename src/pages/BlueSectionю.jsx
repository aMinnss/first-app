// import React from "react";

function BlueSection() {
    return(
        <div style={{ backgroundColor:'#0070A0', width:'100%'}}>
            <div style={{maxWidth: '1130px', height:'550px',margin: '0 auto', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <div>
                    <img src="blueSection-idea.png" alt="blueSection" />
                </div>
                <div style={{maxWidth:'420px', textAlign:'initial', color:'#FFFFFF'}}>
                    <div>
                        <h1 style={{fontFamily:'Fraunces', fontWeight:'normal', fontSize:'42px'}}>Set, forget, and then track.</h1>
                    </div>
                    <div>
                        <p style={{fontSize:'18px'}}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                    </div>
                    <ul style={{fontSize:'16px', padding:'0'}}>
                        <li style={{listStyle:'none'}}>✓ Understand your options</li>
                        <li style={{listStyle:'none'}}>✓ No lock-ins</li>
                        <li style={{listStyle:'none'}}>✓ You own the shares</li>
                    </ul>
                    <button style={{backgroundColor:'#0070A0', padding:'10px 30px', color:'#FFFFFF', border:'none', fontSize:'17px', fontWeight:100}}
                    >
                        Book a Demo
                    </button>
                </div>
            </div>
        </div>
    )
}

export default BlueSection