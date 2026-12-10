async function loadSiteData(){
    const load = await fetch("test.json");
    var siteData = await load.json();
    
    var adj = siteData.adj;
    var obsession = siteData.obsession
    function getText(){
        var ADJSpan = document.getElementById("adj");
        ADJSpan.innerHTML = adj[Math.floor(Math.random() * adj.length)];
        var obsessSpan = document.getElementById("obsession");
        obsessSpan.innerHTML = obsession[Math.floor(Math.random() * obsession.length)]
    }
    getText();

    var headmateList = siteData.headmates;
     
    function getHMTot(){
        var HMTot = 0;
        for (let i = 0; i < headmateList.length; i++) {
            if (headmateList[i].dormant == false){
                HMTot++
            }
        }

    var totSpan = document.getElementById("hmTot");
    totSpan.innerHTML = (HMTot);
}
getHMTot()


function hmSpotlight(index){
    var hmName = document.getElementById("hmName");
    var hmPrn = document.getElementById("hmPrn");
    var hmMisc = document.getElementById("hmMisc");
    var hmPic = document.getElementById("hmPic");
    var headmate = headmateList[index];
    
    hmPic.innerHTML = headmate.pictures;
    hmName.innerHTML = headmate.nname;
    hmPrn.innerHTML = headmate.pronouns;
    hmMisc.innerHTML = headmate.misc;
}

hmSpotlight(Math.floor(Math.random() * headmateList.length));

}
loadSiteData()

var about = document.getElementById("Abt");
var blog = document.getElementById("blog");
var contact = document.getElementById("contact");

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
getOpen(blog);
//getOpen(contact);

//---------------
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
//---------------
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
