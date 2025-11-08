let title=document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("creat");
let tbody=document.getElementById("tbody");

let mood="create";
let temp;



function gettotal(){
   if(price.value !=''){
    alltotal= (+price.value + +taxes.value + +ads.value) 
    - +discount.value;
    total.innerHTML= alltotal;
    total.style.background='#17c437';
   }else{
    total.innerHTML =' ';
    total.style.background='#c63131';

   }

}
//create 
let dataproudct ;
if(localStorage.proudectstoreg !=null){
    dataproudct= JSON.parse(localStorage.proudectstoreg);
}
else{
    dataproudct = [];
}


submit.onclick = function(){

let newpro = {
    title : title.value,
    price : price.value,
    taxes : taxes.value,
    ads : ads.value,
    discount : discount.value,
    total : total.innerHTML,
    count : count.value,
    category : category.value
    
}
if(mood==='create'){
if(newpro.count>1){
    for(let i=0;i<newpro.count;i++){
dataproudct.push(newpro);
    }
}else{
    dataproudct.push(newpro);
}
}else{
dataproudct[temp]=newpro;
mood="create";
submit.innerHTML="create";
count.style.display="block";
}

localStorage.setItem
("proudectstoreg" , JSON.stringify (dataproudct) )
clearinput();
showdata();
}





//clearInput
function clearinput(){
title.value='';
price.value='';
taxes.value='';
ads.value='';
discount.value='';
total.innerHTML='';
count.value='';
category.value=''; 
}


//Read
function showdata(){
   
let table = ``;
for(let i=0; i<dataproudct.length;i++){

 table+=`
   
 <tr>
            <td>${i}</td>
            <td>${dataproudct[i].title}</td>
            <td>${dataproudct[i].price}</td>
            <td>${dataproudct[i].taxes}</td>
            <td>${dataproudct[i].ads}</td>
            <td>${dataproudct[i].discount}</td>
            <td>${dataproudct[i].category}</td>
            <td><button onclick="update(${i})">update</button></td>
            <td><button onclick="deleat(${i})" >deleate</button></td>
             </tr>`
}
tbody.innerHTML=table;
 gettotal();

let btndelate =document.getElementById("deleatall")
if(dataproudct.length>0){
btndelate.innerHTML=`
<button onclick="DelateAll()" >dalete All(${dataproudct.length})</button>
`
}else{
    btndelate.innerHTML=' ';
}
}
showdata(); 





// deleat

function deleat(j){
    dataproudct.splice(j,1);
    localStorage.proudectstoreg=JSON.stringify(dataproudct);
showdata(); 
}
function DelateAll(){
    localStorage.clear();
    dataproudct.splice(0);
    showdata(); 

}

//update
function update(i){
    title.value=dataproudct[i].title;
     price.value=dataproudct[i].price;
      taxes.value=dataproudct[i].taxes;
       ads.value=dataproudct[i].ads;
        discount.value=dataproudct[i].discount;
        gettotal();
         category.value=dataproudct[i].category;
         submit.innerHTML="Update";
         count.style.display='none';
         mood="update";
         temp=i;
         scroll({ 
            top : 0,
            behavior : "smooth",
            
         })
}



//search
let searchmood="sname";
let searchoutput = document.getElementById("search");
function selectmood(id){
    if(id==="searchname"){
searchmood="sname";
searchoutput.placeholder="Search By Name";
    }else{
        searchmood="scatagory";
        searchoutput.placeholder="Search By Gatagory";
    }
searchoutput.focus();

}


function searchByValue(value){
    let table="";
    if(searchmood=="sname"){
for(let i =0;i<dataproudct.length;i++){
    if(dataproudct[i].title.includes(value)){

table+=`
   
 <tr>
            <td>${i}</td>
            <td>${dataproudct[i].title}</td>
            <td>${dataproudct[i].price}</td>
            <td>${dataproudct[i].taxes}</td>
            <td>${dataproudct[i].ads}</td>
            <td>${dataproudct[i].discount}</td>
            <td>${dataproudct[i].category}</td>
            <td><button onclick="update(${i})">update</button></td>
            <td><button onclick="deleat(${i})" >deleate</button></td>
             </tr>`


    }
    }
    }else{
        for(let i =0;i<dataproudct.length ;i++){
    if(dataproudct[i].category.includes(value)){

table+=`
   
 <tr>
            <td>${i}</td>
            <td>${dataproudct[i].title}</td>
            <td>${dataproudct[i].price}</td>
            <td>${dataproudct[i].taxes}</td>
            <td>${dataproudct[i].ads}</td>
            <td>${dataproudct[i].discount}</td>
            <td>${dataproudct[i].category}</td>
            <td><button onclick="update(${i})">update</button></td>
            <td><button onclick="deleat(${i})" >deleate</button></td>
             </tr>`


    }
    }
    }

    tbody.innerHTML=table;

}
