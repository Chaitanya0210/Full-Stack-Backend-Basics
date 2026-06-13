import express from 'express';
const app=express();
app.get('/',(req,res)=>{
    res.send('Server is ready');
});

// get list of 5 jokes

app.get('/jokes',(req,res)=>{

    const jokes = [
  {
    id: 1,
    title: "Programmer Joke",
    content: "Why do programmers prefer dark mode? Because light attracts bugs!"
  },
  {
    id: 2,
    title: "JavaScript Joke",
    content: "Why was the JavaScript developer sad? Because he didn't Node how to Express himself."
  },
  {
    id: 3,
    title: "Computer Joke",
    content: "Why did the computer go to the doctor? It caught a virus."
  },
  {
    id: 4,
    title: "Coding Joke",
    content: "I would tell you a UDP joke, but you might not get it."
  },
  {
    id: 5,
    title: "Debugging Joke",
    content: "Debugging: Being the detective in a crime movie where you are also the murderer."
  }
];

res.send(jokes);

});



const port=process.env.PORT || 3000; 

app.listen(port,()=>{
    console.log(`Server at http:localhost:${port}`);
});

