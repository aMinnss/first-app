// import React from "react";

function Header() {
    return (
        <header style={{maxWidth: '1130px', margin: '0 auto', display:'flex', justifyContent:'space-between', alignItems: 'center'}}>
            <div style={{display:'flex', alignItems:'center'}}>
                <div style={{display:'flex', gap:'5px', marginRight:'30px'}}>
                    <img style={{width:'40px', height:'45px'}} src="/whirl-logo.png" alt="whirl-logo"/>
                    <p style={{margin:'0px', fontSize: '35px', fontWeight: 600}}
                    >
                        Whirl
                    </p>
                </div>
                
                <nav style={{display:'flex', gap:'30px'}}>
                    <a href="" style={{textDecoration:'none', color:'#1F1F1F'}}>Features</a>
                    <a href="" style={{textDecoration:'none', color:'#1F1F1F'}}>Pricing</a>
                    <a href="" style={{textDecoration:'none', color:'#1F1F1F'}}>Integrtion</a>
                    <a href="" style={{textDecoration:'none', color:'#1F1F1F'}}>Learn</a>
                </nav>
            </div>

            <div>
                <a href="" style={{color:'#0070A0', padding:'10px 30px', textDecoration:'none'}}
                >
                    Sign in
                </a>
                <button style={{backgroundColor:'#0070A0', padding:'10px 30px', color:'#FFFFFF', border:'none', fontSize:'17px', fontWeight: 100}}
                >
                    Book demo
                </button>
            </div>
        </header>
    )
}

export default Header