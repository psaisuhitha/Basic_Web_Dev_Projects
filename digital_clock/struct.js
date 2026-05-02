function updateclock()
{
    const now=new Date();
    let hours=now.getHours().toString().padStart(2,0);
    const meridiam=hours>=12 ? "PM":"AM";
    hours=hours%12 || 12;
    hours=hours.toString().padStart(2,0);
    const min=now.getMinutes().toString().padStart(2,0);;
    const sec=now.getSeconds().toString().padStart(2,0);
    const timeString=`${hours}:${min}:${sec} ${meridiam}`;
   document.getElementById("clock").textContent=timeString;
}
updateclock();
setInterval(updateclock,1000);