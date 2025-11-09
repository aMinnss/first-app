// import React from "react";
import './MyResume.css';

function MyResume() {
    return(
        <div className="app-container">
            <header>
                <img src="/woman-icon.png" alt="Аватарка" className='avatar'/>
                <h1>Yeszhanova Amina</h1>
                <p>Frontend-developer</p>
            </header>

            <main>
                <section>
                    <h2>Обо мне</h2>
                    <p>Мне 21 год. Закончила АУЭС. Люблю фотографировать</p>
                </section>
                <section>
                    <h2>Проекты</h2>
                    <a 
                    href="https://final-news-and-categories-project.netlify.app/"
                    target='_blank'
                    >
                        News project
                    </a>
                </section>
                <section className='contacts'>
                    <h2>Контакты</h2>
                    <a href="tel:+77776687835">8(777)668-78-35</a>
                    <a href="mailto:amina.yes03@gmail.com">Моя почта</a>
                </section>  
            </main>
        </div>
    );
}

export default MyResume;