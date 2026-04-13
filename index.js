let saturate = document.getElementById('saturate')
let contrast = document.getElementById('contrast')
let brightness = document.getElementById('brightness')
let sepia = document.getElementById('sepia')
let grayscale = document.getElementById('grayscale')
let blur = document.getElementById('blur')
let hue_rotate = document.getElementById('hue_rotate')
let download=document.getElementById('download')
let clean = document.getElementById('clean')
let img=document.getElementById('img')
let updata = document.querySelector('#input')
let can =document.getElementById('canvas')
let r = can.getContext('2d')
function ne (){
    r.filter='none'
    saturate.value=100
    contrast.value=100
    brightness.value=100
    blur.value=0
    sepia.value=0
    hue_rotate.value=0
    grayscale.value=0

}
window.onload = function () {
    download.style.display = 'none'
    clean.style.display = 'none'
}
updata.onchange = function () {
    ne()
    if (updata.files.length === 0) return
    clean.style.display = 'block'
    download.style.display = 'block'
    let reader = new FileReader()
    reader.readAsDataURL(updata.files[0])
    reader.onload = function () {
        img.src = reader.result
        console.log(files);  
    }
    img.onload=function(e){
         can.width=img.width
         can.height=img.height
        r.drawImage(img,0,0,can.width,can.height)
        img.style.display='none'
      
        
    } 

}
let inputs = document.querySelectorAll('#div-two input')
console.log(inputs);
inputs.forEach(filter=>{
    filter.addEventListener('input',_=>{
        r.filter=`
        saturate(${saturate.value}%)
        contrast(${contrast.value}%)
        brightness(${brightness.value}%)
        sepia(${sepia.value}%)
        grayscale(${grayscale.value})
        blur(${blur.value}px)
        hue-rotate(${hue_rotate.value}deg) 
        `
        r.drawImage(img,0,0,can.width,can.height)
    })
})
function removedata(){
    saturate.value=100
    contrast.value=100
    brightness.value=100
    blur.value=0
    sepia.value=0
    hue_rotate.value=0
    grayscale.value=0
    img.style.filter='none'
    r.filter='none'
    can.style.filter='none'

    
}
function dwnload(){
    download.href=can.toDataURL()
}
