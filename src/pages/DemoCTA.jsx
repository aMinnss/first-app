// import React from "react";

function DemoCTA() {
    return(
        <div style={{maxWidth: '1130px', margin:'0 auto'}}>
            <section style={{maxWidth: '1130px', backgroundColor:'#E6F7FF', textAlign:'initial', padding:'20px 600px 20px 50px', marginBlock:'100px'}}>
                <h1 style={{fontFamily:'Fraunces', fontSize:'42px', fontWeight:'normal', marginBottom:'0px'}}
                >
                    Get started with Whirl
                </h1>
                <p style={{maxWidth:'400px', fontSize:'18px', marginBottom:'30px'}}
                >
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
                </p>
                <button style={{backgroundColor:'#0070A0', color:'#FFFFFF', border:'none', padding:'10px 30px', fontSize:'17px', fontWeight:'normal'}}
                >
                    Book a demo
                </button>
                <ul style={{display:'flex', gap:'20px', color:'#626A72', listStyle:'none', padding:'0'}}>
                    <li>✓ Free 30-day trial</li>
                    <li>✓ No credit-card required</li>
                </ul>
            </section>
        </div>
    )
}

export default DemoCTA