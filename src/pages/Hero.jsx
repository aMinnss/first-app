// import React from "react";

function Hero() {
    return (
        <main>
            <div style={{maxWidth: '1130px', margin: '0 auto'}}>
                <section style={{display:'flex', justifyContent:'space-between', marginTop:'100px'}}>
                    <div style={{maxWidth:'525px', textAlign:'left'}}>
                        <h1 style={{fontFamily:'Fraunces',fontSize:'58px', fontWeight: 400, marginBottom:'0px', width:'485px'}}
                        >
                            Your everyday tasks, automated.
                        </h1>

                        <p style={{maxWidth:'380px', fontSize:'20px', marginTop:'0px'}}
                        >
                            Whirl lets you design and streamline your everyday tasks 
                            and workflows in just a few clicks.
                        </p>

                        <div style={{display:'flex', gap:'20px'}}>
                            <button style={{backgroundColor:'#0070A0', padding:'10px 30px', color:'#FFFFFF', border:'none', fontSize:'17px', fontWeight:'lighter'}}
                            >
                                Book demo
                            </button>
                            <div style={{display:'flex', gap:'5px', alignItems:'center'}}>
                                <button style={{backgroundColor:'#FFFFFF', padding:'10px 10px', color:'#0070A0', border:'none', fontSize:'17px'}}
                                >
                                    Learn more
                                </button>
                                <img src="/hero-arrow.png" alt="arrow" />
                            </div>
                        </div>
                    </div>

                    <img src="/hero-page.png" alt="hero-page" />
                </section>
            </div>
        </main>
    )
}

export default Hero;