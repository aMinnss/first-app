// import React from "react";

function Footer() {
    return(
        <footer style={{maxWidth: '1130px', margin:'0 auto'}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', paddingBlock:'60px'}}>
                <section>
                        <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
                            <img style={{width:'40px', height:'45px'}} src="/whirl-logo.png" alt="whirl-logo"/>
                            <p style={{marginBlock:'0 10px', fontSize: '35px', fontWeight: 600}}
                            >
                                Whirl
                            </p>
                        </div>
                        <div style={{textAlign:"initial"}}>
                            <p style={{margin:'0'}}>
                                Built by {""}
                                <span style={{color:'#0070A0'}}>Nikolai Bain</span>.
                            </p>
                            <p style={{margin:'0'}}> 
                                Powered by {""}
                                <span style={{color:'#0070A0'}}>Webflow</span>.
                            </p>
                        </div>
                </section>
                <section style={{display:'flex', justifyContent:'flex-end', textAlign:'initial', gap:'130px'}}>
                    <div style={{listStyle:'none'}}>
                        <h4 style={{fontWeight:400}}
                        >
                            Info
                        </h4>
                        <ul style={{color:'#626A72', listStyle:'none', padding:0, display:'flex', flexDirection:'column', gap:'5px'}}>
                            <li>Features</li>
                            <li>Pricing</li>
                            <li>Blog</li>
                            <li>Support</li>
                            <li>Terms & Conditions</li>
                            <li>Privacy Policy</li>
                        </ul>
                    </div>
                    <div>
                        <h4 style={{fontWeight:400}}
                        >
                            Admin
                        </h4>
                        <ul style={{color:'#626A72', listStyle:'none', padding:0, display:'flex', flexDirection:'column', gap:'5px'}}>
                            <li>Style Guide</li>
                            <li>Licenses</li>
                            <li>Instructions</li>
                            <li>Changelog</li>
                            <li>Password</li>
                            <li>404</li>
                        </ul>
                    </div>
                    <div>
                        <h4 style={{fontWeight:400}}
                        >
                            Newsletter
                        </h4>
                        <p style={{maxWidth:'180px'}}>Sign up for the latest news, company insights, and Whirl updates.</p>
                        <div style={{display:'flex'}}>
                            <input 
                            type="text" 
                            placeholder="Your email" 
                            style={{border:'none', outline:'none', borderBottom:'2px solid #DEE5EB'}} 
                            />
                            <img src="/footer-arrow.png" alt="arrow" />
                        </div>
                    </div>
                </section>
            </div>  
            <section style={{display:'flex', justifyContent:'space-between', alignItems:'center', borderTop:'2px solid #DEE5EB', paddingBlock:'20px'}}>
                <div style={{fontSize:'13px'}}>
                    <p>
                        © 2022 Whirl. All Rights Reserved. Illustrations by {""}
                        <span style={{color:'#0070A0'}}>Streamline</span>.
                    </p>
                </div>
                <div style={{display:'flex', gap:'20px'}}>
                    <img style={{maxWidth:'22px', height:'23px'}} src="/footer-twitter.png" alt="twitter" />
                    <img style={{maxWidth:'22px', height:'23px'}} src="/footer-linkedIn.png" alt="linkedIn" />
                    <img style={{maxWidth:'22px', height:'23px'}} src="/footer-facebook.png" alt="facebook" />
                </div>
            </section>
        </footer>
    )
}

export default Footer