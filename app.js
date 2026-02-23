const button = document.querySelector("#body");

button.addEventListener('click',()=>{
    console.log('button was clicked')
    function getRandomColor() {
      let r = Math.floor(Math.random() * 256);
      let g = Math.floor(Math.random() * 256);
      let b = Math.floor(Math.random() * 256);

      return `rgb(${r}, ${g}, ${b})`;
    }

    document.body.style.backgroundColor = getRandomColor();
})