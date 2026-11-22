var about = document.getElementById("Abt");
var headmates = document.getElementById("headmates");
var projects = document.getElementById("projects");
var blog = document.getElementById("blog");
var contact = document.getElementById("contact");
var test = document.getElementById("test")

var currTab = about;

function openTab(element) {
    var tab = document.getElementById(element.id + "Tab");
    element.style.display = "flex";
    tab.classList.add("select");
    currTab = element;
    
}

function closeTab (element) {
    var tab = document.getElementById(element.id + "Tab");
    element.style.display = "none";
    tab.classList.remove("select");
}

function getOpen(element){
    var tab = document.getElementById(element.id + "Tab");
    tab.addEventListener("click", function() { 
       closeTab(currTab);
        openTab(element);
    });
}

getOpen(about);
getOpen(headmates);
getOpen(projects);
getOpen(blog);
getOpen(test);
//getOpen(contact);

var adj = [ "An adventureous", "A chaotic", "An artistic"]
var obsession = ["<i>Project Hail Mary</i>", "the night sky", "our partner <3", "programing", "space sci-fi"]

function getText(){
    var ADJSpan = document.getElementById("adj");
    ADJSpan.innerHTML = adj[Math.floor(Math.random() * adj.length)];

    var obsessSpan = document.getElementById("obsession");
    obsessSpan.innerHTML = obsession[Math.floor(Math.random() * obsession.length)]
}
getText();

var headmates = [
    {
        name:"Name",
        pronouns: "Pronouns",
        role: "Role (possibly joke role)",
        firstNoted: `[Date], approx when they showed up/we noticed in headspace.<br/>
        !!Evi Doesn't have one because they hosted for so long we arn't 
        sure the exact date star showed up!!`,
        gender: "Gender",
        age:"In-sys Age",
        quote: "May or may not have a quote/song lyrics here",
        species: "In-sys Species",
        origin:`Origins:<br/>
        >Willowgenic: Created on purpose<br/>
        >Brainmade: not based off pre-existing media<br/>
        >Introject: based off pre-existing media or people.<br/>
        <span class="yellow">!!Introjects have no control over their source. 
        Introjects will have varying degrees of source attachment. 
        Don't immeditely assume an introject wants to be treated or acts like their source!!</span><br/>
        >>Fictive: based off a fictional character/person<br/>
        >>>OCtive: based off an OC (Original Character)<br/>
        >>>Songtive: based off one or more songs<br/>
        >>Factive: based off a real-life person or thing<br/>
        >>Faitive: mix of fictive & factive traits
        `,
        misc:"Miscellaneous info such as important relations or anything they want to say",
        links: `Links to playlists/Voice Claims/Any link they want to put here<br/>
        Picrew credits:<br/>
        <a href="https://picrew.me/en/image_maker/2795963" target="blank">>Ari-1</a><br/>
        <a href="https://picrew.me/share?cd=XyauBKLFfK" target="blank">
        >Ari-2, Asher, Charly, Danger-1, Evi, Opal, Reid, Rylen, Theo, Ves, Zenith-2</a><br/>
        <a href="https://picrew.me/share?cd=p2jKx7aTt8" target="blank">>Ash, Lumi, Tina-2</a><br/>
        <a href="https://picrew.me/share?cd=oxGaGfBTJb" target="blank">>Az, Danger-2, Rowan, Zane</a><br/>
        <a href="https://picrew.me/share?cd=mlczI0ex0G" target="blank">>Evyn, Kai, Quill, Zenith-1</a><br/>
        <a href="https://picrew.me/share?cd=qT2x5gDBRc" target="blank">>Fletcher</a><br/>
        <a href="https://picrew.me/share?cd=UjQo8cvPL6" target="blank">>Hart</a><br/>
        <a href="https://picrew.me/share?cd=nPKi5s6xWi" target="blank">>Luna-1</a><br/>
        <a href="https://picrew.me/share?cd=J6BxsGC9Mq" target="blank">>Luna-2</a><br/>
        <a href="https://picrew.me/en/image_maker/1904634" target="blank">>Luna-3</a><br/>
        <a href="https://picrew.me/share?cd=SHbTH7668e" target="blank">>Rocky</a><br/>
        <a href="https://picrew.me/share?cd=eXBRA6ANXt" target="blank">>Ryon, Silveny, Tina-1</a><br/>
        <a href="https://picrew.me/share?cd=vgI4HWPR1s" target="blank">>Texas</a><br/>
        
        `,

        pictures: `<p>Pictures go here, captions underneath<br/> 
        Still working on geting pics for several headmates</p>
        <img src="hmpics/zen-picrew.png">
        Zenith-1<img src="hmpics/zen-2.png">Zenith-2 `,
    },
    {
        name:"Abby",
        pronouns: "He/Any",
        role: "Demon",
        firstNoted: "October 14, 2026",
        gender: "Demon",
        age:"Ageless",
        quote: "This vessel requires Fruit Loops!",
        species: "Demon",
        origin:"Haunted Hotel",
        misc:`I like Tina, she's pretty cool, like Esther.`,
        links:``,
        pictures: `<img src="hmpics/Abby.jpg">`,
    },
    {
        name:"Triple A",
        pronouns: "Any",
        role: "(new)",
        firstNoted: "November 21, 2026",
        gender: "Cassgender",
        age:"Ageless/~18",
        quote: "",
        species: "?(new)?",
        origin:"Brainmade",
        misc:`Alex, Axel, Atlas`,
        links:``,
        pictures: `none rn...`,
    },
    {
        name:"Ari",
        pronouns: "She/They",
        role: "Media Zesper",
        firstNoted: "July 12, 2026",
        gender: "Girl",
        age:"13",
        quote: `Human beings have the remarkable ability to accept the abnormal 
        and make it normal -Andy Weir, <em>Project Hail Mary</em>`,
        species: "Foxkin (Zesper)",
        origin:"OCtive - 1st draft of Zesper Chronicles",
        misc: `I prefer being called the old term of "foxkin" 
        because thats wat we first called it before switching to zesper. 
        Also I don't have any of the nerfs the zespers have 
        due to our new worldbuilding. ¬⩊¬<br/><br/>
        Friends: Nova :D
        `,
        links: "",
        pictures: `<img src="hmpics/ari-1.png"> Best picture  
        <img src="hmpics/ari-2.png"> Take away Human ears `,
    },
    {
        name:"Asher",
        pronouns: "They/Pup/Dream/He",
        role: "Astro Tech",
        firstNoted: "March 24, 2026",
        gender: "Agender",
        age:"16",
        quote: `Once we accept our limits, we can go beyond them - Albert Einstein`,
        species: "Human",
        origin:"Brainmade",
        misc:"Friends: Evi",
        links: "",
        pictures: `<img src="hmpics/asher.png">`,
    },
    {
        name:"Ash",
        pronouns: "It/Sie",
        role: "Little",
        firstNoted: "May 30, 2026",
        gender: "Girl",
        age:"5",
        quote: ``,
        species: "Human",
        origin:"Brainmade",
        misc: `Please treat me like a child <br/>
        Caretaker: Az<br/>
        Friends: Silveny, Lumi`,
        links: ``,
        pictures: `<img src="hmpics/ash.webp">`,
    },
    {
        name:"Az",
        pronouns: "She/They",
        role: "Caretaker/SysMom",
        firstNoted: "May 16, 2026",
        gender: "",
        age:"27",
        quote: `Yes, you will rise from the ashes, but the burning comes first.<br/>
            For this part, darling, you must be brave.<br/>
            -Kalen Dion`,
        species: "Human",
        origin:"Brainmade",
        misc: `As the sysmom I tend to take care of everyone and 
        be a general comforter.<br/><br/>
        Family: Danger, Zane, Ethan<br/>
        Friends: Rowan <br/>
        Caretaker of: Ash, Vesper`,
        links: `<a href="https://open.spotify.com/playlist/1NlAZwl57jsyEo8sZ2C0Fg" target="blank"> Playlist </a>`,
        pictures: `<img src="hmpics/Az.webp">`,
    },
    {
        name:"Biolumine",
        pronouns: "It/Glow/Ruin/Vein/They",
        role: "(new)",
        firstNoted: "November 16, 2026",
        gender: "",
        age:"Ageless",
        quote: "",
        species: "Warden-ish (minecraft)",
        origin:"Minecraft",
        misc:``,
        links:``,
        pictures: `no pics rn`,
    },
    {
        name:"Blade",
        pronouns: "Cut/Stain/🔪",
        role: "SH Urge Holder",
        firstNoted: "November 18, 2026",
        gender: "NB",
        age:"17",
        quote: "",
        species: "Human",
        origin:"Brainmade",
        misc:`I don't know why I'm here either.`,
        links:``,
        pictures: `<img src="hmpics/blade.png">`,
    },
    {
        name:"Cat",
        pronouns: "She/Her",
        role: "Cat",
        firstNoted: "January 28, 2026",
        gender: "Female",
        age:"Adult",
        quote: ``,
        species: "Cat",
        origin:"Brainmade - Willowgenic?",
        misc: `Doesn't do much, hangs with the littles a lot though -Tommy <br/>
        Bestie: Theo<br/>
        Friend: Lumi
        `,
        links: ``,
        pictures: "no pic yet...",
    },
    {
        name:"Charly",
        pronouns: "He/They/She",
        role: "Golden Retreiver",
        firstNoted: "June 14, 2026",
        gender: "Bigender (boy/girl)",
        age:"16",
        quote: "And the universe said I love you because you are love - Minecraft",
        species: "Werewolf (<i>Wolf Children</i> style)",
        origin:"Brainmade",
        misc: `Hi, I'm Charly! I'm very energetic and appeared right around 
        when Evyn (my beautiful partner) appeared! 
        I tend to stay with fur and generally keep howls spirits up!<br/><br/>
        Dating: Evyn`,
        links: `<a href="https://open.spotify.com/playlist/1ICjZ7JwC8z46ERScw3wfW" target="blank">
        Playlist</a>  <a href="https://open.spotify.com/track/3d4WE2mXks9S6qyxUABSmv" target="blank">
        Voice Claim</a>`,
        pictures: `<img src="hmpics/charly.png">`,
    },
     {
        name:"Cirrus",
        pronouns: "They/Fluff/Aether",
        role: "It Heckn' Wimdy",
        firstNoted: "August 21, 2026",
        gender: "No thanks",
        age:"Ageless??",
        quote: ``,
        species: "Humannoid concept of clouds n shit",
        origin:"Brainmade",
        misc:`Cousins: Cysrix, Zer0, Senka`,
        links:``,
        pictures: `<img src="hmpics/cir.png">`,
    },
    {
        name:"Cystrix",
        pronouns: "Any",
        role: "StormKeeper",
        firstNoted: "October 24, 2026",
        gender: "Storm",
        age:"Ageless",
        quote: "",
        species: "Storm",
        origin:"Brainmade",
        misc:`Cousins: Cirrus, Zer0, Senka`,
        links:``,
        pictures: `<img src="hmpics/CyPic.jpg">`,
    },
    {
        name:"Danger",
        pronouns: "He/They",
        role: "God",
        firstNoted: "May 2, 2026",
        gender: "Chaos",
        age:"17",
        quote: `No one's coming to save you, but no one's coming to stop you either | Through Hell to the stars`,
        species: "Explosion/Chaos God",
        origin:"Brainmade",
        misc: "Family: Az, Ash",
        links: `<a href="https://open.spotify.com/playlist/46zHm8sxmKftu1TAzKGEvS" target="blank">
           God Complex (playlist)</a>  
            <a href="https://pin.it/4cnPvZBpc" target="blank">My Pintrest Board <a/>`,
        pictures: `<img src="hmpics/danger-1.png"><img src="hmpics/danger-2.png">`,
    },
    {
        name:"Esther",
        pronouns: "She/Her",
        role: "Shemon",
        firstNoted: "October 14, 2026",
        gender: "",
        age:"13",
        quote: "",
        species: "Human",
        origin:"Haunted Hotel",
        misc:`Tina is a great teacher :>`,
        links:``,
        pictures: `<img src="hmpics/Esther.jpg">`,
    },
    {
        name:"Ethan",
        pronouns: "He/Him",
        role: "Tech Crew",
        firstNoted: "July 5, 2026",
        gender: "Boy",
        age:"19",
        quote: ``,
        species: "Human",
        origin:"Brainmade",
        misc:`Hi, I'm a big techie and tend to do some of the 
        coding around here with Hart.<br/>
        <br/>
        Family: Az, Zane`,
        links: ``,
        pictures: `<img src="hmpics/ethan.png">`,
    },
     {
        name:"Evelyn",
        pronouns: "She/They",
        role: "Aura",
        firstNoted: "July 6, 2026",
        gender: "Demi-girl",
        age:"16",
        quote: "",
        species: "Human",
        origin:"Brainmade",
        misc:`I like opals ^-^ <br/>
        `,
        links: ``,
        pictures: `<img src="hmpics/opal-1.png">
        <img src="hmpics/opal-2.jpg"><img src="hmpics/opal-3.jpg">`,
    },
    {
        name:"Evi",
        pronouns: "They/Star/She",
        role: "Host",
        firstNoted: "",
        gender: "Agender Girlflux",
        age:"16",
        quote: `They told me I was vital in the plan to save my life 
        so I promised mine in hope I'd be the one holding the knife | 
        Heaven's Gate - Amélie Farren`,
        species: "Enderman",
        origin:"Brainmade",
        misc:`I'm like the "core" you could say. 
        However I definitly don't think thats like a thing.
        If you belive in that though I definitly don't think I'm the "original" either. 
        I just split a lot of sysmates.<br/><br/>
        Friends: Asher, Theo, Ryon, Quill`,
        links: `<a href="https://pin.it/1BFIhrTkb" target="blank"> Pintrest Board </a>`,
        pictures: `<img src="hmpics/evi.png">`,
    },
    {
        name:"Fletcher",
        pronouns: "They/He",
        role: "Energy holder",
        firstNoted: "August 2, 2026",
        gender: "Gendervoid",
        age:"13-14",
        quote: `Shoot for the moon, even if you miss you'll land among the stars.`,
        species: "Human?",
        origin:"Brainmade",
        misc:`Hi! You can call me either Fletch or Fletcher idc :p<br/>
        I like arrows n stuff :D<br/><br/>
        Friends: Tommy`,
        links: `<a href="https://pin.it/6SZhmDDZr" target="blank"> My Pintrest Board! :p </a>"`,
        pictures: `<img src="hmpics/fletch.png">`,
    },
    {
        name:"Hades",
        pronouns: "He/Him",
        role: "Doggo",
        firstNoted: "July 16, 2026",
        gender: "Male",
        age:"Adult",
        quote: "",
        species: "Semi-realistic Minecraft Woods Wolf",
        origin:"Minecraft Woods Wolf",
        misc:`Can often be seen with Tommy (-Null)<br/><br/>
        Bestie: Tommy<br/>
        Friend: Lumi`,
        links: ``,
        pictures: "no pic yet...",
    },
    {
        name:"Hart",
        pronouns: "She/They",
        role: "Tech Elf",
        firstNoted: "June 26, 2026",
        gender: "Girlvoid",
        age:"17",
        quote: `Speak the truth, even if your voice shakes`,
        species: "Elf (semi-KotLC)",
        origin:"Brainmade",
        misc:`Dormant? <br/>
        Friend: Rylen, Reid`,
        links: ``,
        pictures: `<img src="hmpics/hart.png">`,
    },
    {
        name:"Kai",
        pronouns: "Glitch/Void/They/He",
        role: "Holo Tech",
        firstNoted: "April 7, 2026",
        gender: "Robotgender",
        age:"15",
        quote: `Am I a robot of a doll, 
        am I anything at all maybe a flaw like me doesn't 
        deserve to know hunching over standing tall 
        I lost my identity so very long ago | Language of the Lost - Riproducer`,
        species: "Holographic Assistant",
        origin:"Brainmade",
        misc:`Dormant?<br/>
        Friend: Ka'lle`,
        links: `<a href="https://pin.it/7ifFZR6Hb" target="blank"> Pintrest Board </a>`,
        pictures: `<img src="hmpics/kai.webp">`,
    },
     {
        name:"Ka'lle",
        pronouns: "Flux/they",
        role: "Space Explorer",
        firstNoted: "September 11, 2026",
        gender: "masc-alligned",
        age:"24",
        quote: "",
        species: "Frella (anthro cat from og story)",
        origin:"Brainmade-ish",
        misc:`Friend: Kai`,
        links:``,
        pictures: `no pic yet...`,
    },
     {
        name:"Kia",
        pronouns: "He/They",
        role: "Funny Bunny",
        firstNoted: "September 14, 2026",
        gender: "Boy",
        age:"23",
        quote: "hooway -me",
        species: "Human",
        origin:"The Amazing Digital Circus",
        misc:`Face claim is based off Ikimaru's human Jax design. `,
        links:``,
        pictures: `<img src="hmpics/kia.jpg">`,
    },
    {
        name:"Lumi",
        pronouns: "She/They",
        role: "Joy/Childhood Holder",
        firstNoted: "March 30, 2026",
        gender: "Girl",
        age:"7",
        quote: `Take a short moment to gather your thougts,
        your head and your heart are just one foot apart | Head and Hart - TV Room`,
        species: "Human",
        origin:"Brainmade",
        misc:`Treat me how I want to be treated! <br/>
        Family: Rowan, Silveny, Theo<br/>
        Friends: Cat, Ash, Ryon, Quill, Hades, Tommy`,
        links: ``,
        pictures: `<img src="hmpics/lumi.png">`,
    },
    {
        name:"Luna",
        pronouns: "She/Any",
        role: "Quiet Girlie",
        firstNoted: "July 29, 2026",
        gender: "Girl",
        age:"16 (regresses to 12)",
        quote: `love falls like the rain,
        but my feelings never dried for you | Red Pack - Kevian Kraemer<br/><br/>
        Ignorance means nothing to find,
        lost things go where eyes avoid and I was made to be destroyed, 
        I'm losing my mind | Losing my Mind - Amélie Farren`,
        species: "Human",
        origin:"Brainmade",
        misc:`Quiet, soft girl, pretty nice (-Null)`,
        links: `<a href="https://open.spotify.com/playlist/3b0M1S2ZfzmdwlhN7JTBg9" target="blank">Luna's Likes (playlist)<a/>`,
        pictures: `<img src="hmpics/luna-1.png"> This one's best 
        <img src="hmpics/luna-2.png">
        <img src="hmpics/luna-3.png">`,
    },
       {
        name:"Mark",
        pronouns: "He/Him",
        role: "The Martian",
        firstNoted: "September 23, 2026",
        gender: "Boy",
        age:"32",
        quote: "",
        species: "Human",
        origin:"The Martian - Andy Weir",
        misc:`We mostly call him Watney.<br/><br/>
        Friends: Ari, Grace, Rocky`,
        links:``,
        pictures: `<img src="hmpics/watney.jpg">`,
    },
    {
        name:"Nova",
        pronouns: "Any",
        role: "Space Thing",
        firstNoted: "July 17, 2026",
        gender: "No",
        age:"Ageless",
        quote: "",
        species: "Star-thing",
        origin:"Brainmade",
        misc:`My bestie and I are the best alters in here ¬ᴗ¬ sorry not sorry 𓁹‿𓁹
        <br/>Bestie:Ari`,
        links: `<a href="https://open.spotify.com/playlist/4FzDEkleuM1pAkRzuyOYcD" target="blank">Nova's Music</a>  
            <a href="https://pin.it/5VhJCvDWu" target="blank"> Pintrest board </a>`,
        pictures: `<img src="hmpics/nova.jpg"> Drawn by yours truly :3`,
    },
    {
        name:"Null",
        pronouns: "They/Void/Null",
        role: "Caretaker/Protector",
        firstNoted: "July 9, 2026",
        gender: "Sure",
        age:"Adult",
        quote: "The most basic form of mind control is repetition.",
        species: "Void",
        origin:"Brainmade",
        misc:`I help mask a lot and generally keep feelings under control. <br/>
        Sibling:Senka`,
        links: ``,
        pictures: `<img src="hmpics/nova-1.png"> True form 
        <img src="hmpics/nova-2.png"> human-esqe form`,
    },
    {
        name:"Quill",
        pronouns: "They/Xe/Fae/Forest/Mountain",
        role: "Host",
        firstNoted: "June 3, 2026",
        gender: "Forestgender/Autumngender",
        age:"16",
        quote: `All the fake shit, where's your Oscar? 
        Wearin' my name like a collar, threw you a bone just to get scratched,
         meet my canines (Bitch I bite back) | HOUNDSOFHELL - Mad Tsai 
         <br/><br/>
         What if its midnight driving, 
         what if its heart rates rising,
         what if I stay when you want me to go? 
         Yeah, these things never happened to no one. 
         What if its hypnotizing, what if we just can't hide it, 
         what if our love's straight up cinematic, 
         I wanna watch how it happens | Cinematic - Will Linley`,
        species: "Fairy",
        origin:"Brainmade",
        misc:`Dormant? <br/>Friends: Evi, Lumi`,
        links: ``,
        pictures: `<img src="hmpics/quill.webp">`,
    },
    {
        name:"Reid",
        pronouns: "He/She",
        role: "Anarchist",
        firstNoted: "June 24, 2026",
        gender: "Bigenderfluid (Boy/Girl)",
        age:"17",
        quote: `Too much, too much, people complain too much
        Hate me but that's not my concern | Right Now - Confetti
        <br/><br/>
        I'm not phased by the things you gotta say
        I guess I got my head in the clouds | Right Now - Confetti
        <br/><br/>
        When life is shit, Turn the music up`,
        species: "Human",
        origin:"Brainmade",
        misc:`My least favorite color and fruit is orange. <br/>
        Friends: Ry(len), Hart`,
        links: `<a href="https://pin.it/5cw8L85CJ" target="blank">Draw me in these please!!</a><br/>
        <a href="https://open.spotify.com/playlist/4n8UrKarVgxTa7Isl90yG0" target="blank">
        Reid's Tunes</a>`,
        pictures: `<img src="hmpics/reid.png">`,
    },
       {
        name:"Rex",
        pronouns: "He/It",
        role: "PuppyBoy",
        firstNoted: "September 13, 2026",
        gender: "Boy",
        age:"15",
        quote: "",
        species: "Human - Therian Dog",
        origin:"Brainmade",
        misc:`Very shifty when he fronts. Also a sysDoubter -Charly`,
        links:``,
        pictures: `<img src="hmpics/rex.png">`,
    },
       {
        name:"River",
        pronouns: "They/He",
        role: "Flowstate",
        firstNoted: "September 8, 2026",
        gender: "No Thanks",
        age:"27",
        quote: "",
        species: "Water Fairy",
        origin:"Brainmade",
        misc:`Gender is shit`,
        links:``,
        pictures: `<img src="hmpics/river.jpg">`,
    },
    {
        name:"Rocky",
        pronouns: "Th♪y/H♪ (They/He)",
        role: "Rock",
        firstNoted: "June 1, 2026",
        gender: "Eridian",
        age:"Adult",
        quote: `"Words of <em>great</em> encouragement!" Rocky - <i>Project Hail Mary</i>`,
        species: "Eridian",
        origin: "Rocky - Project Hail Mary (Movie)",
        misc:`Friends: Grace, Ari, Watney`,
        links: ``,
        pictures: `<img src="hmpics/rocky.webp">`,
    },
    {
        name:"Rowan",
        pronouns: "He/Him",
        role: "Caretaker/Protector",
        firstNoted: "March 28, 2026",
        gender: "Non-binary on the male side",
        age:"28",
        quote: `whether you think you can or you think you can't, you're right. | 
        Listen, smile, agree, 
        then do whatever the fuck you were going to do anyway. -RDJ`,
        species: "Demon",
        origin:"Brainmade",
        misc:`Friends: Az <br/>
        Family: Lumi`,
        links: `<a href="https://open.spotify.com/track/5gPRWJA9LoEkkXtic380AA" target="blank">
        Voice Claim</a>  
        <a href="https://pin.it/4H6qGSjAB" target="blank"> Pintrest Board</a>`,
        pictures: `<img src="hmpics/rowan.webp">`,
    },
    {
        name:"Rylen",
        pronouns: "He/They",
        role: "Knight",
        firstNoted: "June 17, 2026",
        gender: "Genderqueer",
        age:"17",
        quote: `I'll tell you the story of a warrior 
        who fought the fight of love, 
        with every wound he wore he raised his sword 
        and marched through tears and blood | 
        Story of a Warrior - John Michael Howell`,
        species: "Human",
        origin:"Brainmade",
        misc:`So I'm a knight,<br/>
        Friends: Hart, Reid`,
        links: `<a href="https://www.tiktok.com/t/ZP8Gj9jaU" target="blank">
        Voice Claim (First Voice)</a>`,
        pictures: `<img src="hmpics/rylen.png">`,
    },
       {
        name:"Ryland",
        pronouns: "He/Him",
        role: "Patron Saint of One-Way Trips",
        firstNoted: "September 23, 2026",
        gender: "Boy",
        age:"32",
        quote: "",
        species: "Human",
        origin:"Project Hail Mary (Book & Movie)",
        misc:`We mostly call him Grace <br/><br/>
        Friends: Ari, Watney, Rocky`,
        links:``,
        pictures: `<img src="hmpics/ryland.jpg">`,
    },
     {
        name:"Ryon",
        pronouns: "He/They",
        role: "Starboi",
        firstNoted: "March 28, 2026",
        gender: "Boy",
        age:"15",
        quote: "I like pizza and want to eat more of it/ref x3",
        species: "Human",
        origin:"Brainmade",
        misc:`I love Calzones! If you get one near us, I <em>will</em> front.<br/><br/>
        Friends:Lumi, Theo, Evi`,
        links: `<a href="https://pin.it/5FDAWBrOt" target="blank"> Pintrest Board</a>`,
        pictures: `<img src="hmpics/ryon.webp">`,
    },
       {
        name:"Senka",
        pronouns: "Dark/It/They",
        role: "The Shadow",
        firstNoted: "October 4, 2026",
        gender: "",
        age:"Ageless",
        quote: "",
        species: "Shadow",
        origin:"Brainmade",
        misc:`Sibling: Null<br/>
        Cousin: Cystrix, Cirrus, Zer0`,
        links:``,
        pictures: `<img src="hmpics/senka.webp">`,
    },
    {
        name:"Silveny",
        pronouns: "She/Her",
        role: "Little",
        firstNoted: "June 10, 2026",
        gender: "Girl",
        age:"5",
        quote: "",
        species: "Human",
        origin:"Brainmade",
        misc:`I love Unicorns!<br/><br/>
        Family:Lumi<br/>
        Friends:Ash`,
        links: `<a href="https://pin.it/3euYrIY7x" target="blank"> Unicorns!!!! </a>`,
        pictures: `<img src="hmpics/silveny.png">`,
    },
    {
        name:"Texas",
        pronouns: "He/Him",
        role: "Cowboy",
        firstNoted: "June 16, 2026",
        gender: "Boy",
        age:"34",
        quote: `Yippy kai yay motherfuckers`,
        species: "Human",
        origin:"Brainmade",
        misc:`Texas, Dakota, The Cowboy, any work for me. 
        (He also really likes the library for some reason. -Null, Evi)`,
        links: ``,
        pictures: `<img src="hmpics/texas.png">`,
    },
    {
        name:"Theo",
        pronouns: "He/They",
        role: "Bee Boi",
        firstNoted: "May 17, 2026",
        gender: "Boy",
        age:"13",
        quote: "",
        species: "Human",
        origin:"Brainmade",
        misc:`I like animes! :> 
        <br/><br/>
        Family: Lumi<br/>
        Bestie: Cat<br/>
        Friends: Ryon, Evi, Tommy`,
        links: ``,
        pictures: `<img src="hmpics/theo-1.png"><img src="hmpics/theo-2.jpg">`,
    },
    {
        name:"Ti",
        pronouns: "She/They/Any",
        role: "Ti-84",
        firstNoted: "August 30, 2026",
        gender: "fem-aligned",
        age:"Ageless",
        quote: "",
        species: "anthro tiger",
        origin:"Brainmade",
        misc:`faceclaim is tigress from Kung fu Panda`,
        links:``,
        pictures: `no pic yet...`,
    },
    {
        name:"Tina",
        pronouns: "She/They",
        role: "Necromancer",
        firstNoted: "May 18, 2026",
        gender: "Girl",
        age:"27",
        quote: `Fame is a gun and I point it blind, 
        crash and burn girl baby swallow it blind 
        you got a front row seat and I, 
        I got a taste of the glamorous life 
        love is a drug that I can't deny, 
        I'm your dream girl but you're not my type
        you got a front row seat and I, 
        I got a taste of the glamorous life | 
        Fame is a Gun -Addison Rae
        <br/><br/>
        (Don't hate the girl, 
        just hate the crime) 
        oh forgive me lord 
        oh I'm a good girl, 
        I'd never hurt a fly, 
        but I've got walls to climb 
        oh, forgive me lord, 
        oh a minor chord, 
        you put me in this house, 
        I had to crawl right out, 
        run rabbit, run rabid | 
        Run Rabbit - Mollie Elisabeth`,
        species: "Human",
        origin:"Songtive - Necromancer-Legrand",
        misc:`Don't hurt the body...`,
        links: `<a href="https://open.spotify.com/playlist/13GphB6UQ7T79BTCtGhYO9" target="blank">
        Tina's Playlist</a>`,
        pictures: `<img src="hmpics/tina-1.png"><img src="hmpics/tina-2.png">`,
    },
    {
        name:"Tommy",
        pronouns: "He/Him",
        role: "Tommy Minecraft",
        firstNoted: "July 14, 2026",
        gender: "Boy",
        age:"Slider 16-22",
        quote: `"Who am I without you?" -Me<br/>
        "Yourself." -Tubbo (My Bsf)`,
        species: "Human",
        origin:"Faitive - Tommyinnit/Tom Simons",
        misc:`If I'm fronting, please don't treat me like the actual Tom Simons! 
        I will refer to us as the same person, but I'm aware we are fundamentally different.<br/><br/>
        Bestie: Hades<br/>
        Friends: Theo, Lumi, Fletch <br/>
        Art by @Shmeckdoesstuff on twitter`,
        links: `<a href="https://open.spotify.com/playlist/1f9mlzalrqvLP5w6AB5D8j" target="blank">
        Tommy's Jams</a>  
        <a href="https://pin.it/6dPNfZvoc" target="blank"> Pintrest Board >:) </a>`,
        pictures: `<img src="hmpics/tommy.jpg">`,
    },
     {
        name:"Wolfe",
        pronouns: "Fur/Paw/Hunt/Howl",
        role: "Wolfkid",
        firstNoted: "June 12, 2026",
        gender: "WolfGender",
        age:"16",
        quote: `Ask for more, the universe isn't on a budget`,
        species: "Werewolf (<i>Wolf Children</i> style)",
        origin:"Brainmade",
        misc:`I will bark at you.<br/><br/>
        Dating:Charly`,
        links: `<a href="https://open.spotify.com/playlist/60qiOvAgXqA0HfZjqlHyj5" target="blank"> Playlist </a>`,
        pictures: `<img src="hmpics/evyn.jpg">`,
    },
    {
        name:"Ves",
        pronouns: "Night/Star/Void",
        role: "Guilt/Fear Holder",
        firstNoted: "April ??, 2026",
        gender: "Agender",
        age:"17",
        quote: "",
        species: "Fallen Angel",
        origin:"Brainmade",
        misc:`I'm learning to be better.<br/>
        Caretaker: Az`,
        links: ``,
        pictures: `<img src="hmpics/ves.png">
        <img src="hmpics/ves-3.png">
        Super awesome ArtFight attack drawn by my bestie @nameless_vessel <3 (-Nova)
        <img src="hmpics/ves-2.jpg"> 
        ArtFight Attack by @mikkiasie`,
    },
    {
        name:"Zane",
        pronouns: "They/Them",
        role: "John Zenith",
        firstNoted: "June 19, 2026",
        gender: "Non-Binary",
        age:"18",
        quote: "",
        species: "Human",
        origin:"Brainmade",
        misc:` Hi, I'm Zane. I'm pretty chill and I help Mom with the littles.
        <br/>Family: Az, Ethan`,
        links:``,
        pictures: `<img src="hmpics/zane.png">`,
    },
    {
        name:"Zer0",
        pronouns: "They/Axis/Orbit",
        role: "Balance Holder",
        firstNoted: "August 13, 2026",
        gender: "",
        age:"Ageless",
        quote: "",
        species: "Gravity",
        origin:"Brainmade",
        misc:` Cousins: Senka, Cirrus, Cystrix`,
        links:``,
        pictures: `<img src="hmpics/zer0.png">`,
    },
    
];


function addToList(index){
    var list = document.getElementById("list");
    var hminfo = headmates[index];
    var newDiv = document.createElement("div");
    newDiv.innerHTML= `<p>${hminfo.name}</p>`;

    newDiv.addEventListener("click", function(){
        sethmCont(index);
    });
    list.appendChild(newDiv);
};

for(let i=0; i<headmates.length; i++){
    addToList(i);
}

function sethmCont(index){
    var name = document.getElementById("name");
    var pronouns = document.getElementById("pronouns");
    var role = document.getElementById("role");
    var firstNoted = document.getElementById("firstNoted");
    var gender = document.getElementById("gender");
    var age = document.getElementById("age");
    var quote = document.getElementById("quote");
    var species = document.getElementById("species");
    var origin = document.getElementById("origin");
    var misc = document.getElementById("misc");
    var links = document.getElementById("links");
    var pict = document.getElementById("pictures");

    name.innerHTML = headmates[index].name;
    pronouns.innerHTML = headmates[index].pronouns;
    role.innerHTML = headmates[index].role;
    firstNoted.innerHTML = headmates[index].firstNoted;
    gender.innerHTML = headmates[index].gender;
    age.innerHTML = headmates[index].age;
    quote.innerHTML = headmates[index].quote;
    species.innerHTML = headmates[index].species;
    origin.innerHTML = headmates[index].origin;
    misc.innerHTML = headmates[index].misc;
    links.innerHTML = headmates[index].links;
    pict.innerHTML = headmates[index].pictures;
};
sethmCont(0);

function getHMTot(){
    var totSpan =document.getElementById("hmTot");
    totSpan.innerHTML = (headmates.length - 1)
}
getHMTot()

function hmSpotlight(index){
    var hmName = document.getElementById("hmName");
    var hmPrn = document.getElementById("hmPrn");
    var hmMisc = document.getElementById("hmMisc");
    var hmPic = document.getElementById("hmPic");
    var headmate = headmates[index];
    
    hmPic.innerHTML = headmate.pictures;
    hmName.innerHTML = headmate.name;
    hmPrn.innerHTML = headmate.pronouns;
    hmMisc.innerHTML = headmate.misc;
}
hmSpotlight(Math.floor(Math.random() * headmates.length));

async function jsonTest(){
    const fest = await fetch("test.json");
    const testVal = await fest.json();
    
    var name = document.getElementById("tname");
    var pronouns = document.getElementById("tpronouns");
    var role = document.getElementById("trole");
    var firstNoted = document.getElementById("tfirstNoted");
    var gender = document.getElementById("tgender");
    var age = document.getElementById("tage");
    var quote = document.getElementById("tquote");
    var species = document.getElementById("tspecies");
    var origin = document.getElementById("torigin");
    var misc = document.getElementById("tmisc");
    var links = document.getElementById("tlinks");

    name.innerHTML = testVal.headmates[0].name;
    pronouns.innerHTML = testVal.headmates[0].pronouns;
    role.innerHTML = testVal.headmates[0].role;
    firstNoted.innerHTML = testVal.headmates[0].firstNoted;
    gender.innerHTML = testVal.headmates[0].gender;
    age.innerHTML = testVal.headmates[0].age;
    quote.innerHTML = testVal.headmates[0].quote;
    species.innerHTML = testVal.headmates[0].species;
    origin.innerHTML = testVal.headmates[0].origin;
    misc.innerHTML = testVal.headmates[0].misc;
    links.innerHTML = testVal.headmates[0].links;
}

jsonTest();

 async function jsontest2(){
    
    const fest = await fetch("test.json");
    const testVal = await fest.json();

    var testname = document.getElementById("tname");
    JSON.stringify(testname);

    testVal.headmates[0].name = testname;

}
jsontest2();




function getTag(element){
        element.addEventListener("click", function() { 
            if(element.classList.contains("tagsel")){
                element.classList.remove("tagsel");
                getProjs();
           } else {
                element.classList.add("tagsel");
                getProjs();
            };
        });
};

var current = document.getElementById("current");
var y2026 = document.getElementById("2026");
/*var y2025 = document.getElementById("2025");
var y2024 = document.getElementById("2024");*/
var art = document.getElementById("art");
var af = document.getElementById("af");
var tech = document.getElementById("tech");
var HC = document.getElementById("HC");
var doodles = document.getElementById("doodles");
var td = document.getElementById("td");
var crafts = document.getElementById("crafts");
getTag(current);
getTag(y2026);
/*getTag(y2025);
getTag(y2024);*/
getTag(art);
getTag(af);
getTag(tech);
getTag(HC);
getTag(doodles);
getTag(td);
getTag(crafts)

var projects = [
    {
        projname:"Our Website",
        projpic:`<img src="proj/zen-sitenew.png">`,
        otherpics: [
            `<img src="proj/zen-site2.png">`,
            `<img src="proj/zen-site3.png">`,
            `<img src="proj/zen-site4.png">`,
            `<img src="proj/zen-site5.png">`,
        ],
        desc: `Our homebase where we can put info on our plurality, 
            past and current projects, and give an easy intro to others about us.`,
        projtags:"current, 2026, HC, tech",
        num: 0,
    },
    {
        projname:"NovaOS",
        projpic:`<img src="proj/novaos.png">`,
        otherpics: [],
        desc: "A simple, small space-themed WebOS made for HackClub.",
        projtags:"current, 2026, HC, tech",
        num: 1,
    },
    {
        projname:"Archie Enjoying a Drink",
        projpic:`<img src="ArtFight/archie.png">`,
        otherpics: [],
        desc: "An Artfight attack towards @Aim's Archie",
        projtags:"2026, art, af",
        num: 2,
    },
    {
        projname:"FallingStarStruck",
        projpic:`<img src="ArtFight/fallingStarStruck.png">`,
        otherpics: [],
        desc: "An ArtFight attack towards @Tigertearz' Stardawg (currently hidden)",
        projtags:"2026, art, af",
        num: 3,
    },
    {
        projname:"Sleepy Boi",
        projpic:`<img src="ArtFight/SleepyBoi.png">`,
        otherpics: [],
        desc: "An ArtFight attack towards @hauntober's ambrose",
        projtags:"2026, art, af",
        num: 4,
    },
    {
        projname:"Vexia",
        projpic:`<img src="ArtFight/vexia.png">`,
        otherpics: [],
        desc: "An ArtFight attack towards @Crowsnest22's Vexia",
        projtags:"2026, art, af",
        num: 5,
    },
    {
        projname:"Young Dominy",
        projpic:`<img src="ArtFight/youngDominy.png">`,
        otherpics: [],
        desc: "Our first ArtFight attack! Character is our bestie @Nameless_Vessel's Dominy Ström ",
        projtags:"2026, art, af",
        num: 6,
    },
    {
        projname:"Hades' Mask",
        projpic:`<img src="crafts/hades-maskFront.jpeg">`,
        otherpics: [`<img src="crafts/hades-maskSide.jpeg">`],
        desc: `An animal mask 
           <span class="spoiler">(don't call them "therian masks" 
           non-therians can wear them too >:[)</span>
           we made that looks somewhat like Hades. `,
        projtags:"2026, art, crafts",
        num: 7,
    },
    {
        projname:"Evi Doodle",
        projpic:`<img src="Tommy's Doodles/evi-td.jpeg">`,
        otherpics: [],
        desc: "A doodle of Evi by Tommy",
        projtags:"2026, art, doodles, td",
        num: 8,
    },
    {
        projname:"Wolfe Doodle",
        projpic:`<img src="Tommy's Doodles/evyn-td.jpeg">`,
        otherpics: [],
        desc: "A doodle of wolfe by Tommy",
        projtags:"2026, art, doodles, td",
        num: 9,
    },
    {
        projname:"Silveny & Az Doodle",
        projpic:`<img src="Tommy's Doodles/silAz-td.jpeg">`,
        otherpics: [],
        desc: "Az holding Silveny, drawn by Tommy",
        projtags:"2026, art, doodles, td",
        num: 10,
    },
    {
        projname:"Theo Doodle",
        projpic:`<img src="Tommy's Doodles/theo-td.jpeg">`,
        otherpics: [],
        desc: "A doodle of Theo by Tommy",
        projtags:"2026, art, doodles, td",
        num: 11,
    },
    {
        projname:"Tommy Doodle",
        projpic:`<img src="Tommy's Doodles/tommy-td.jpeg">`,
        otherpics: [],
        desc: "Tommy laughing, by Tommy",
        projtags:"2026, art, doodle, td",
        num: 12,
    },
    {
        projname:"Tommy's 1st Doodle",
        projpic:`<img src="Tommy's Doodles/tommy2-td.jpeg">`,
        otherpics: [],
        desc: "Tommy starting to draw, finding his style.",
        projtags:"2026, art, doodles, td",
        num: 13,
    },
    {
        projname:"Ves Doodle",
        projpic:`<img src="Tommy's Doodles/ves-td.jpeg">`,
        otherpics: [],
        desc: "Ves being night moody self, by Tommy",
        projtags:"2026, art, doodles, td",
        num: 14,
    },
    {
        projname:"2nd Ves Doodle",
        projpic:`<img src="Tommy's Doodles/ves2-td.jpeg">`,
        otherpics: [],
        desc: "Wing practice, by Tommy",
        projtags:"2026, art, doodles, td",
        num: 15,
    },
    {
        projname:"Cheerleaders",
        projpic:`<img src="doodles/luTina-fl.jpeg">`,
        otherpics: [],
        desc: "Lumi and Tina cheerleading. What for? Who knows. Drawn by Fletch",
        projtags:"2026, art, doodles",
        num: 16,
    },
    {
        projname:"Duos - Lumi & Rowan",
        projpic:`<img src="digital art/rowanlumi.jpg">`,
        otherpics: [],
        desc: "They're basically father & child",
        projtags:"2026, art",
        num: 17,
    },
    {
        projname:"Duos - Evi & Kai",
        projpic:`<img src="digital art/evikai.jpg">`,
        otherpics: [],
        desc: "Drawn back when Evi still liked the Human-eque form",
        projtags:"2026, art",
        num: 18,
    },

]

var seltags = document.getElementsByClassName("tagsel");

function getProjs() {
    if (seltags.length >= 1) { //if tags are selected display only those 
         deleteAllProj();
         addTaggedProjs();
    } else { //no tags are selected, display everything 
         deleteAllProj();
         addAllProjs();
    }
}

function deleteAllProj(){  //remove everything
    var currProjs = document.getElementsByClassName("showpic");//stuff that is showing
    var currProjsLeng = currProjs.length; //turn it solid

    for(let i=0; i < currProjsLeng; i++){
        currProjs[0].remove();//actually take it off
    }
}

function addTaggedProjs(){ // *works*
    for(let i=0; i < seltags.length; i++){ //for if there is multiple tags selected
        var tagName = seltags[i].id;

        for(let i=0; i<projects.length; i++){
            if(projects[i].projtags.includes(tagName)){
                addToShow(i);

            }
        }
    }
}

function addAllProjs(){
    for(let i=0; i< projects.length; i++){
        addToShow(i);  //make visible
    }

}

function clickAdd(){
    if(document.getElementsByClassName("showpic").length < 1){
        for(let i=0; i< projects.length; i++){
            addToShow(i);  //make visible
        }
    }
}

function addToShow(index){
    var sc = document.getElementById("showcase");
    var divTotal = document.createElement("div");

    divTotal.innerHTML = `
    <p>${projects[index].projname}</p>
     ${projects[index].projpic}
     <br/>`

    divTotal.classList.add("showpic");
    divTotal.id = projects[index].num;
    sc.appendChild(divTotal);

    divTotal.addEventListener("click", function(){
        spotlight(index);
    });
          
}

function spotlight(index) {
    var spotlight = document.getElementById("spotlight");
    var splTitle = document.getElementById("splTitle");
    var splDesc = document.getElementById("splDesc");
    var splPics = document.getElementById("splPics");
    var splClose = document.getElementById("splClose");
    var Larrow = document.getElementById("splLarrow");
    var Rarrow = document.getElementById("splRarrow");

    var AllPics = [projects[index].projpic,];
    var CurrPic = 0;

    if(projects[index].otherpics.length >= 1){
        for(i=0; i< projects[index].otherpics.length; i++){
             AllPics.push(projects[index].otherpics[i])
         }
         splPics.innerHTML =  AllPics[CurrPic];
    } else {
        Larrow.style.display = "none";
        Rarrow.style.display = "none";
        splPics.innerHTML =  AllPics[CurrPic];
    }

    Rarrow.addEventListener("click", function(){
            CurrPic++
            splPics.innerHTML =  AllPics[CurrPic];
    })

    Larrow.addEventListener("click", function(){
            CurrPic--
            splPics.innerHTML =  AllPics[CurrPic];
    })

     splTitle.innerHTML = projects[index].projname;
     splDesc.innerHTML = projects[index].desc;

     splClose.addEventListener("click", function(){
         spotlight.style.display = "none";
    })
    spotlight.style.display = "flex";
}

function putCurrent(){
    for(i=0; i< projects.length; i++){
        if(projects[i].projtags.includes("current")){
            var scroll = document.getElementById("scroll");
            var addProj = document.createElement("div");

            addProj.classList.add("proj");
            addProj.innerHTML = `
            ${projects[i].projpic}
            <p>${projects[i].projname}</p>
            `;
            scroll.appendChild(addProj);
        }
    }
}

putCurrent();
putCurrent();

var blogPosts =[
    {
        title: `First day of Junior Year`,
        date: `Aug. 12, 2026`,
        body: ` 
            Dispite being a half day, today was very interesting. 
            It started off pretty normal, my sister of course being late to the car 
            (I'm driving us this year). <br/>
            When we arrived at school there was only five minutes left 
            until the tardy bell rang and we still needed to get our 
            updated schedules and put our stuff in our locker. <br/>
            Unlike every other school schedule we'll have over the 
            course of this next school season, we had homeroom first.
            I of course made it to homeroom on time before we went to chapel. 
            During chapel the principal just went on and on, 
            but eventually we were let out to our first period, 
            which for me was Spanish 2. <br/> When everyone had sat down 
            and we were going to start, it was halfway through our 
            already short period. We went through the syllabus but didn't have any time to 
            start the syllabus homework. Next was weightlifting. Pretty uneventful, 
            we just went through the syllabus. Same with Portfolio. 
            When going to forensics someone called my name and when I 
            turned to look, someone was staring right at me probably trying to 
            talk to me, I was just trying to get to class so I said, "Later!" 
            If I was supposed to recognize them, I didn't, sorry. <br/>
            In forensics, after going through the syllabus we did several stations to introduce us to 
            different concepts we'd be working with. <br/> In US history we pretended 
            to be people in the future who didn't know anything about the USA and had to infer
            things based off a penny. <br/> In theology we were told thart we're having a quiz on monday. Fun -_-<br/>
            In English and PreCalc we just went over the syllabus. <br/>
            Now I'm back home and working on this site. 
            The Projects tab mostly works, but has a weird glitch with the art and 
            ArtFight tags even though their ids are "art" and "af" respectfully.
            `,
    },
    {
        title: `2nd Day of Junior Year`,
        date: `Aug. 13, 2026`,
        body: `
            Suprisingly, there's still no math homework, 
            or much homework in general, just theology.<br/>
            really dissocitive today for some reason. Emo Sib left with Mom to the MCR/PTV
            concert... I wanted to go but instead she took one of their other friends. 
            Totally not jealous... (╥˰╥") <br/>
            Still no clue whats going on with the project tags.
            `,
    },
    {
        title: `Word Count`,
        date: `Aug. 20, 2026`,
        body: `
            After school today I had to pick my sib up from volleyball, 
            but I had to wait for two hours. in those two hours, 
            I continued writing a fanfic i had been working on. 
            Around the beginning I glanced at the number of words it had, it only had two chapters, 
            and chapter one was pretty short, yet somehow it almost had the amount of 
            words my original story currently has
            (granted, the original story has a full ~11 page chapter one 
            and the beginning of chapter two). It probably has more now. O.O
        `,
    },
    {
        title: `BlogTop`,
        date: `Aug. ??, 2026`,
        body: `
            Zenith's IRL Stories
        `,
    },
]

/*
    {
        title: `title`,
        date: `Aug. ??, 2026`,
        body: `
            start
        `,
    },
    */

function addPost(index) {
    var postDiv = document.createElement("div");
    var blogWall = document.getElementById("posts");

    if (blogPosts[index].title == "BlogTop"){
          var BlogId = "BlogTop";

          postDiv.innerHTML = `${blogPosts[index].body}`;
          postDiv.id = BlogId;

    } else {
        //*
        postDiv.innerHTML = `
        <div class="postTop"> 
        <h3>${blogPosts[index].title}</h3>
        <p class="postDate">${blogPosts[index].date}</p> 
        </div>
        <p class="bodyText">${blogPosts[index].body}</p>
        `;
        //*/
    }
         
    postDiv.classList.add("postDes");
    blogWall.appendChild(postDiv);
}

for(i=0; i< (blogPosts.length); i++){
        addPost(i);
}
blogClick()

function blogClick(){
    //console.log("click")
    var blogTop = document.getElementById("BlogTop");
    blogTop.scrollIntoView();
}

/*function checkUser(){
    var devEnd = document.getElementById("devEnd");
    var popup = document.getElementById("devEndCheck");
    var pass = document.getElementById("typedPass")

    devEnd.addEventListener("click", function() {
        popup.style.display = "flex";
        getPass(pass)
       
    })
}

checkUser()

function getPass(pw){  
    console.log("success");
        
    console.log(pw);
        
    if (pw === "test"){      
        console.log("success");
    }
}
*/
