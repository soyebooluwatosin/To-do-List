// function createCircle(radius){
//    return{
//     radius,
//     draw:function(){
//         console.log("draw");
//     }
// } }

// function Circle(radius){
//     this.radius=radius;
//     this.draw=function(){
//         console.log("draw");
// }} 
// const another=new Circle(1);
//DOM Manipulation
const ul=document.querySelector('ul');
const li=document.createElement('li');
ul.append(li)
li.innerText='X-men';
li.setAttribute('class','list-items')
