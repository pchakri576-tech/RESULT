const database = {

"25K61A05N4":{

name:"P. Chakri Naga Sai",

branch:"Computer Science and Engineering (CSE)",

subjects:[

["DMGT201","Discrete Mathematics & Graph Theory",28,60,88,"A",4],

["JAVA202","Java Programming",29,62,91,"A+",4],

["ADS203","ADS & Analysis of Algorithms",27,59,86,"A",4],

["DLCO204","Digital Logic & Computer Organization",25,58,83,"B+",4],

["UHV205","Universal Human Values",29,65,94,"A+",2],

["ADSL206","ADS Laboratory",30,68,98,"O",2],

["JLAB207","Java Laboratory",29,67,96,"O",2],

["PYLAB208","Python Laboratory",30,69,99,"O",2]

],

sgpa:"7.80",

cgpa:"7.80",

status:"PASS"

}

};

function searchResult(){

let hall=document.getElementById("hallticket").value.trim().toUpperCase();

let student=database[hall];

if(!student){

alert("Hall Ticket Not Found");

return;

}

document.getElementById("resultBox").style.display="block";

document.getElementById("htno").innerHTML=hall;
document.getElementById("name").innerHTML=student.name;
document.getElementById("branch").innerHTML=student.branch;

let rows="";

student.subjects.forEach(function(sub){

rows+=`
<tr>
<td>${sub[0]}</td>
<td>${sub[1]}</td>
<td>${sub[2]}</td>
<td>${sub[3]}</td>
<td>${sub[4]}</td>
<td>${sub[5]}</td>
<td>${sub[6]}</td>
</tr>
`;

});

document.getElementById("marksTable").innerHTML=rows;
document.getElementById("sgpa").innerHTML="SGPA : "+student.sgpa;
document.getElementById("cgpa").innerHTML="CGPA : "+student.cgpa;
document.getElementById("status").innerHTML="RESULT : "+student.status;

}