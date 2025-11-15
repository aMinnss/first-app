// import React from "react";

function Safety() {
    return(
        <div style={{backgroundColor:'#F7F9FA'}}>
            <div style={{maxWidth: '1130px', margin: '0 auto', paddingBlock:'50px'}}>
                <h1 style={{ width: '650px', height: '100px', fontFamily:'Fraunces', fontWeight:'normal', fontSize:'42px', textAlign:'initial'}}
                >
                    We will take care of everything, so you can get back to relaxing.
                </h1>

                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                    <div style={{maxWidth:'490px'}}>
                        <section style={{borderBlock:'2px solid #C2CDD8'}}>
                            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                                <div style={{display:'flex', alignItems:'center', fontFamily:'Fraunces'}}>
                                    <img style={{ maxWidth: '32px', height: '32px' }} src="/safety-thumbtack.png" alt="safety-thumbtack" />
                                    <h2 style={{ fontWeight: 500, fontSize:'21px'}}
                                    >
                                        Anti-loss technology
                                    </h2>
                                </div>
                                <img style={{ maxWidth: '18px', height: '10px' }} src="/safety-downArrow.png" alt="downArrow" />
                            </div>
                            <p style={{marginBlock: '0 15px', maxWidth:'374px', textAlign:'initial', marginInline:'35px'}}
                            >
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            </p>
                        </section>

                        <section style={{display:'flex', alignItems:'center', justifyContent:'space-between', fontFamily:'Fraunces', color:'#626A72', borderBlock:'2px solid #C2CDD8'}}>
                            <div style={{display:'flex', alignItems:'center', fontFamily:'Fraunces'}}>
                                <img style={{ maxWidth: '32px', height: '32px' }}  src="/safety-smile.png" alt="safety-smile" />
                                <h2 style={{ fontWeight:'lighter', fontSize:'20px'}}
                                >
                                    Exchange easily
                                </h2>
                            </div>
                            <img style={{ maxWidth: '18px', height: '10px' }} src="/safety-downArrow.png" alt="downArrow" />
                        </section>

                        <section style={{display:'flex', alignItems:'center', justifyContent:'space-between', fontFamily:'Fraunces', color:'#626A72', borderBlock:'2px solid #C2CDD8'}}>
                            <div style={{display:'flex', alignItems:'center', fontFamily:'Fraunces'}}>
                                <img style={{ maxWidth: '32px', height: '32px' }}  src="/safety-smile.png" alt="safety-smile" />
                                <h2 style={{ fontWeight:'lighter', fontSize:'20px'}}
                                >
                                    Fully encrypted
                                </h2>
                            </div>
                            <img style={{ maxWidth: '18px', height: '10px' }} src="/safety-downArrow.png" alt="downArrow" />
                        </section>

                        <section style={{display:'flex', alignItems:'center', justifyContent:'space-between', fontFamily:'Fraunces', color:'#626A72', borderBlock:'2px solid #C2CDD8'}}>
                            <div style={{display:'flex', alignItems:'center', fontFamily:'Fraunces'}}>
                                <img style={{ maxWidth: '32px', height: '32px' }}  src="/safety-smile.png" alt="safety-smile" />
                                <h2 style={{ fontWeight:'lighter', fontSize:'20px'}}
                                >
                                    Plenty of options
                                </h2>
                            </div>
                            <img style={{ maxWidth: '18px', height: '10px' }} src="/safety-downArrow.png" alt="downArrow" />
                        </section>
                    </div>
                    <div>
                        <img src="/safety-computer.png" alt="safety-computer" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Safety;