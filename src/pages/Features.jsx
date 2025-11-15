// import React from "react";

function Features() {
    return (
        <div style={{maxWidth: '1130px', margin: '0 auto'}}>
            <p style={{fontSize:'24px', marginTop:'150px'}}>Trusted by 50,000+ companies</p>
            <section style={{maxWidth   :'auto', height:'30px' ,display:'flex', justifyContent:'center', gap:'50px'}}>
                <img src="/hero-focusfox.png" alt="focusfox" />
                <img src="/heo-nowInTech.png" alt="nowInTech" />
                <img src="/hero-optimer.png" alt="optimer" />
                <img src="/hero-carded.png" alt="carded" />
            </section>
            <section style={{maxWidth:'1130px', display:'flex', gap:'30px' ,margin: '200px auto', textAlign:'initial'}}>
                <div style={{backgroundColor:'#FAEA73', padding:'25px 30px'}}>
                    <img src="/features-fast.png" alt="features-fast" />
                    <h2 style={{margin: 0, fontWeight:'500', fontFamily:'Fraunces'}}>Fast. Really fast.</h2>
                    <p style={{margin: 0}}>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                </div>
                <div style={{backgroundColor:'#CCEFF6', padding:'25px 30px'}}>
                    <img src="/features-money.png" alt="features-money" />
                    <h2 style={{margin: 0, fontWeight:500, fontFamily:'Fraunces'}}>More bang for buck.</h2>
                    <p style={{margin: 0}}>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                </div>
                <div style={{backgroundColor:'#F7CEDC', padding:'25px 30px'}}>
                    <img src="/features-safe.png" alt="features-safe" />
                    <h2 style={{margin: 0, fontWeight:500, fontFamily:'Fraunces'}}>Safe and secure.</h2>
                    <p style={{margin: 0}}>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                </div>
            </section>
        </div>
    )
}

export default Features