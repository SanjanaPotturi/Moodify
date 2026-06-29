const songs = {

happy: [

{
title:"Happy - Pharrell Williams",
url:"https://www.youtube.com/results?search_query=Happy+Pharrell+Williams"
},

{
title:"Can't Stop The Feeling - Justin Timberlake",
url:"https://www.youtube.com/results?search_query=Cant+Stop+The+Feeling"
},

{
title:"Best Day Of My Life - American Authors",
url:"https://www.youtube.com/results?search_query=Best+Day+Of+My+Life"
},

{
title:"Good Life - OneRepublic",
url:"https://www.youtube.com/results?search_query=Good+Life+OneRepublic"
}

],

sad:[

{
title:"Someone Like You - Adele",
url:"https://www.youtube.com/results?search_query=Someone+Like+You+Adele"
},

{
title:"Let Her Go - Passenger",
url:"https://www.youtube.com/results?search_query=Let+Her+Go+Passenger"
},

{
title:"Fix You - Coldplay",
url:"https://www.youtube.com/results?search_query=Fix+You+Coldplay"
},

{
title:"Photograph - Ed Sheeran",
url:"https://www.youtube.com/results?search_query=Photograph+Ed+Sheeran"
}

],

relax:[

{
title:"Weightless - Marconi Union",
url:"https://www.youtube.com/results?search_query=Weightless+Marconi+Union"
},

{
title:"Sunset Lover - Petit Biscuit",
url:"https://www.youtube.com/results?search_query=Sunset+Lover"
},

{
title:"River Flows In You",
url:"https://www.youtube.com/results?search_query=River+Flows+In+You"
},

{
title:"Bloom - ODESZA",
url:"https://www.youtube.com/results?search_query=Bloom+ODESZA"
}

],

study:[

{
title:"Lofi Hip Hop Beats",
url:"https://www.youtube.com/results?search_query=Lofi+Hip+Hop+Beats"
},

{
title:"Deep Focus Music",
url:"https://www.youtube.com/results?search_query=Deep+Focus+Music"
},

{
title:"Coding Music",
url:"https://www.youtube.com/results?search_query=Coding+Music"
},

{
title:"Study Jazz",
url:"https://www.youtube.com/results?search_query=Study+Jazz"
}

],

workout:[

{
title:"Believer - Imagine Dragons",
url:"https://www.youtube.com/results?search_query=Believer+Imagine+Dragons"
},

{
title:"Stronger - Kanye West",
url:"https://www.youtube.com/results?search_query=Stronger+Kanye+West"
},

{
title:"Eye Of The Tiger",
url:"https://www.youtube.com/results?search_query=Eye+Of+The+Tiger"
},

{
title:"Till I Collapse",
url:"https://www.youtube.com/results?search_query=Till+I+Collapse"
}

],

party:[

{
title:"Levitating - Dua Lipa",
url:"https://www.youtube.com/results?search_query=Levitating+Dua+Lipa"
},

{
title:"Blinding Lights - The Weeknd",
url:"https://www.youtube.com/results?search_query=Blinding+Lights"
},

{
title:"Uptown Funk",
url:"https://www.youtube.com/results?search_query=Uptown+Funk"
},

{
title:"Shake It Off",
url:"https://www.youtube.com/results?search_query=Shake+It+Off"
}

],

romantic:[

{
title:"Perfect - Ed Sheeran",
url:"https://www.youtube.com/results?search_query=Perfect+Ed+Sheeran"
},

{
title:"All Of Me - John Legend",
url:"https://www.youtube.com/results?search_query=All+Of+Me+John+Legend"
},

{
title:"Until I Found You",
url:"https://www.youtube.com/results?search_query=Until+I+Found+You"
},

{
title:"Thinking Out Loud",
url:"https://www.youtube.com/results?search_query=Thinking+Out+Loud"
}

]

};

function showSongs(mood){

let output="";

songs[mood].forEach(song=>{

output += `
<div class="song">

<div>
<h3>${song.title}</h3>
</div>

<button onclick="window.open('${song.url}','_blank')">
▶ Listen
</button>

</div>
`;

});

document.getElementById("songs").innerHTML=output;

}

const hour=new Date().getHours();

let greeting="";

if(hour<12){

greeting="☀ Good Morning!";

}

else if(hour<18){

greeting="🌤 Good Afternoon!";

}

else{

greeting="🌙 Good Evening!";

}

document.getElementById("greeting").innerHTML=greeting;
function randomMood(){

const moods = Object.keys(songs);

const mood = moods[Math.floor(Math.random()*moods.length)];

showSongs(mood);

}