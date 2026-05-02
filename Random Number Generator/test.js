const min=document.getElementById('min');
const max=document.getElementById('max');
const resetbtn=document.getElementById('reset');
const generatebtn=document.getElementById('generate');
const display=document.getElementById('randomnumber');
function reset()
{
    min.value=1;
    max.value=100;
display.textContent="Click the button to change the content";
}
function generate()
{
  const minval=parseInt(min.value);
  const maxval=parseInt(max.value);
  if (isNaN(minval) || isNaN(maxval) || minval >= maxval) {
        alert("Please enter valid minimum and maximum values.");
        return;
  }
    const rand=Math.floor(Math.random()*(maxval-minval+1))+minval;
    display.textContent=rand;
}
resetbtn.addEventListener('click',reset);
generatebtn.addEventListener('click',generate);