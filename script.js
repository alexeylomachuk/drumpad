
let greenButton = document.querySelector('#green')
let lightpinkButton = document.querySelector('#lightpink')
let blueButton = document.querySelector('#blue')
let yellowButton = document.querySelector('#yellow')
let cyanButton = document.querySelector('#cyan')
let lightblueButton = document.querySelector('#lightblue')
let orangeredButton = document.querySelector('#orangered')
let limeButton = document.querySelector('#lime')
let verylightpinkButton = document.querySelector('#verylightpink')

greenButton.onclick = () => {console.log("808")}
lightpinkButton.onclick = () => {console.log("Shaker")}
blueButton.onclick = () => {console.log("Crash")}
yellowButton.onclick = () => {console.log("Hat")}
cyanButton.onclick = () => {console.log("Open hat")}
lightblueButton.onclick = () => {console.log("Rim")}
orangeredButton.onclick = () => {console.log("Kick")}
limeButton.onclick = () => {console.log("Snare")}
verylightpinkButton.onclick = () => {console.log("Clap")}


let key_sound_808 = new Audio('./sounds/snd-808.mp3')
let key_sound_clap = new Audio('./sounds/snd-clap.mp3')
let key_sound_crash = new Audio('./sounds/snd-crash.mp3')
let key_sound_kick = new Audio('./sounds/snd-kick.mp3')
let key_sound_openhat = new Audio('./sounds/snd-openhat.mp3')
let key_sound_rim = new Audio('./sounds/snd-rim.mp3')
let key_sound_shaker = new Audio('./sounds/snd-shaker.mp3')
let key_sound_snare = new Audio('./sounds/snd-snare.mp3')

window.addEventListener('keypress',(e)=>{
    let pressedKey = e.key;

    if (e.key == "q"){
        console.log("808")
        greenButton.classList.add('shine')
        key_sound_808.currentTime = 0.1
        key_sound_808.play()
        let animId = setTimeout(()=>{
            greenButton.classList.remove('shine')
        },500)
    }
    else if (e.key == "w"){
        console.log("Shaker")
        lightpinkButton.classList.add('shine')
        key_sound_shaker.currentTime = 0.1
        key_sound_shaker.play()
        let animId = setTimeout(()=>{
            lightpinkButton.classList.remove('shine')
        },500)
    }
    else if (e.key == "e"){
        console.log("Crash")
        blueButton.classList.add('shine')
        key_sound_crash.currentTime = 0.1
        key_sound_crash.play()
        let animId = setTimeout(()=>{
            blueButton.classList.remove('shine')
        },500)
    }
    else if (e.key == "a"){
        console.log("Hat")
        yellowButton.classList.add('shine')
        let animId = setTimeout(()=>{
            yellowButton.classList.remove('shine')
        },500)
    }
    else if (e.key == "s"){
        console.log("Open hat")
        cyanButton.classList.add('shine')
        key_sound_openhat.currentTime = 0.1
        key_sound_openhat.play()
        let animId = setTimeout(()=>{
            cyanButton.classList.remove('shine')
        },500)
    }
    else if (e.key == "d"){
        console.log("Rim")
        lightblueButton.classList.add('shine')
        key_sound_rim.currentTime = 0.1
        key_sound_rim.play()
        let animId = setTimeout(()=>{
            lightblueButton.classList.remove('shine')
        },500)
    }
    else if (e.key == "z"){
        console.log("Kick")
        orangeredButton.classList.add('shine')
        key_sound_kick.currentTime = 0.1
        key_sound_kick.play()
        let animId = setTimeout(()=>{
            orangeredButton.classList.remove('shine')
        },500)
    }
    else if (e.key == "x"){
        console.log("Snare")
        limeButton.classList.add('shine')
        key_sound_snare.currentTime = 0.1
        key_sound_snare.play()
        let animId = setTimeout(()=>{
            limeButton.classList.remove('shine')
        },500)
    }
    else if (e.key == "c"){
        console.log("Clap")
        verylightpinkButton.classList.add('shine')
        key_sound_clap.currentTime = 0.1
        key_sound_clap.play()
        let animId = setTimeout(()=>{
            verylightpinkButton.classList.remove('shine') 
        },500)
    }
})