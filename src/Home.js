import Projects from "./Projects";
import Socials from "./Social";
import useFetch from "./useFetch";

let posts = [
    {
        "title": "MyShell",
        "summary": "A C program which creates a linux shell that can run basic commands",
        "description": "A basic bash shells that allow commands to be input and processed without ending the terminal. Has a colored prompt and multiple commands can be put in a single line and all be run at the same time",
        "link": "https://github.com/Brian0706/MyShell"
    },
    {
        "title": "LAN-Gaming",
        "summary": "There are two C programs, one that creates a server and one that creates a client. The server hosts multiplayer games which up to 16 players can play at the same time",
        "description": "A peer to peer network that allows players to play a selection of games using the CLI using one of the computers as a central server to connect everybody else",
        "link": "https://github.com/Brian0706/LAN-Gaming"
    },
    {
        "title": "Enryption",
        "summary": "A game which I built with a group of mentees that I taught for a year at Stonybrook",
        "description": "This game was made as a part of Project Quack where a mentor helps to guide a group of mentees to make a piece of software through the course of a year. The game is a roguelike card game with procedurally generated maps and the player must navigate through a series of battles on this map to win",
        "link": "https://github.com/vzheng147/ProjectQuack"
    },
    {
        "title": "Gamejam Games",
        "summary": "A collection of games that I made for various game jams",
        "description": "Here is some small games I made in my free time for some game jams I particpated in. The games span a wide array of genres such as platforming and infinite runners.",
        "link": "https://bellatorrex.itch.io"
    }
]

const Home = () => {
    return (<div className="Home">
        <h1>Hi! I'm <b className="Name">Brian Chau</b></h1>
        <div className="About">
            <img className="Selfie" src={require("./Selfie.jpg")} alt="A picture of me :)" />
            <p className="AboutMe">Who am I? My name is Brian Chau and I am a student at Stonybrook University, majoring in Computer Science. I have always loved computers. Now, in college, I am always seeing what I can learn inside and outside of the classroom. Although I don't what I want to do yet, my passion for computer science and coding has and will continue to push me as I continue my journey.</p>
        </div>
        <Projects projects={posts} title="Here some of my work!" />
        <Socials />
    </div>);
}

export default Home;