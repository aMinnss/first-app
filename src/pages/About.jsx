// import React from "react";

function About() {
    return(
        <div style={{maxWidth: '1130px', margin: '0 auto', padding:'100px', display:'flex', justifyContent:'space-between', textAlign:'initial'}}>
            <div>
                <h1 style={{fontFamily:'Fraunces', fontSize:'42px', fontWeight: 400, maxWidth:'250px'}}
                >
                    What's Whirl all about?
                </h1>
            </div>
            <div style={{display:'flex', gap:'50px', maxWidth:'732px'}}>
                <div>
                    <h2 style={{fontFamily:'Fraunces', fontSize:'25px', fontWeight:'normal', marginBlock: '60px 0'}}
                    >
                        All on one place.
                    </h2>
                    <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                </div>
                <div>
                    <img src="about-magnifier.png" alt="magnifier" />
                    <h2 style={{fontFamily:'Fraunces', fontSize:'25px', fontWeight:'normal', margin: 0}}
                    >
                        Get daily alerts.
                    </h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</p>
                </div>
                <div>
                    <img src="about-secure.png" alt="secure" />
                    <h2 style={{fontFamily:'Fraunces', fontSize:'25px', fontWeight:'normal', margin: 0}}
                    >
                        Safe and secure.
                    </h2>
                    <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                </div>
            </div>
        </div>
    )
}

export default About