// import React from "react";

function Posts() {
    return(
        <div style={{backgroundColor:'#F7F9FA'}}>
            <div style={{maxWidth: '1130px', margin: '0 auto', textAlign:'initial', paddingBlock:'50px'}}>
                <section style={{display:'flex', justifyContent:'space-between', alignItems:'end'}}>
                    <h1 style={{fontFamily:'Fraunces', fontSize:'42px', fontWeight: 400, margin: 0}}
                    >
                        Get smarter, with our blog.
                    </h1>
                    <button style={{backgroundColor:'#F7F9FA',color:'#0070A0',padding:'10px 30px', border:'none', fontSize:'17px', fontWeight:100}}>
                        See All Posts
                    </button>
                </section>
            
                <section style={{display:'flex', justifyContent:'space-between', gap:'30px', marginBlock:'50px'}}>
                    <article style={{backgroundColor:'#FFFFFF', maxWidth:'355px'}}>
                        <img style={{maxWidth: '100%', height: 'auto'}} src="posts-pinkPhone.png" alt="Phone" />
                        <div style={{padding:'15px'}}>
                            <p style={{color:'#2C90C9', backgroundColor:'#E6F7FF', display: 'inline-block',padding:'2px 15px 5px 15px', margin:'0', fontSize:'12px'}}
                            >
                                Improvements
                            </p>
                            <h2 style={{fontFamily:'Fraunces', fontSize:'25px', fontWeight:'normal', margin: 0}}
                            >
                                Automating Daily Tasks from Your Phone
                            </h2>
                            <p>Dicta nihil ratione corrupti. Aut dolorem dolores omnis laboriosam ratione sequi. Provident ad sed velit. Est ea ab.</p>
                            <time dateTime="2022-04-24">April 24, 2022</time>
                        </div>
                    </article>

                    <article style={{backgroundColor:'#FFFFFF', maxWidth:'355px'}}>
                        <img style={{maxWidth: '100%', height: 'auto'}} src="posts-blueComputer.png" alt="Computer" />
                        <div style={{padding:'15px'}}>
                            <p style={{color:'#2C90C9', backgroundColor:'#E6F7FF', display: 'inline-block',padding:'2px 15px 5px 15px', margin:'0', fontSize:'12px'}}
                            >
                                Tips & Tricks
                            </p>
                            <h2 style={{fontFamily:'Fraunces', fontSize:'25px', fontWeight:'normal', margin: 0}}
                            >
                                Can You Automate Group Learning?
                            </h2>
                            <p>Dicta nihil ratione corrupti. Aut dolorem dolores omnis laboriosam ratione sequi. Provident ad sed velit. Est ea ab.</p>
                            <time dateTime="2022-04-24">April 24, 2022</time>
                        </div>
                    </article>

                    <article style={{backgroundColor:'#FFFFFF', maxWidth:'355px'}}>
                        <img style={{maxWidth: '100%', height: 'auto'}} src="posts-yellowMoney.png" alt="Money" />
                        <div style={{padding:'15px'}}>
                            <p style={{color:'#2C90C9', backgroundColor:'#E6F7FF', display: 'inline-block',padding:'2px 15px 5px 15px', margin:'0', fontSize:'12px'}}
                            >
                                News
                            </p>
                            <h2 style={{fontFamily:'Fraunces', fontSize:'25px', fontWeight:'normal', margin: 0}}
                            >
                                Our $3,000,000 B Round Investors
                            </h2>
                            <p>Eos ipsum et est quis neque cum. Quis autem est eligendi amet animi eaque. Itaque minus illo delectus vel vitae dolores minus.</p>
                            <time dateTime="2022-04-24">April 24, 2022</time>
                            </div>
                    </article>
                </section>
            </div>
        </div>
    )
}

export default Posts