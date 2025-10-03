function findnumber(){
    let robot;
    robot = Math.round(10*(Math.random()));
    let number;
    number = Number(document.getElementById("number").value);
if(number == robot){
    document.getElementById(`result`).innerHTML = "Yutdingiz";
    document.getElementById(`you`).innerHTML = number;
    document.getElementById(`robot`).innerHTML = robot;
    document.getElementById(`ddd`).style.background = "green"
}
else{
    document.getElementById(`result`).innerHTML = "Yutqazdingiz";
    document.getElementById(`you`).innerHTML = number;
    document.getElementById(`robot`).innerHTML = robot;
     document.getElementById(`ddd`).style.background = "red"
}
}