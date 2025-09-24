
function typeKey(key){
    console.log(key);
    document.getElementById('output').value+=key;
    
}
function backspace(){
    document.getElementById('output').value=(document.getElementById('output').value).slice(0,-1)
}
function enter(){
     document.getElementById('output').value+= "\n";
}
function togglecaps(){
   caps=!caps;   
}