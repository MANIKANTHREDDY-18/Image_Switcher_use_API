// try{

// }catch(err){

// }
// function myfun(){
//     console.log("hello");
     
    
// }
// //setTimeout(myfun,1000);
// setInterval(myfun,1000);

const fetchApi= async()=>
{
            let imageurl = null;
            try{
                    let res = await fetch("https://dog.ceo/api/breeds/image/random")
                    let data = await res.json()
                    imageurl =data.message

            }catch(err){
                            console.log(err);
                            
            }
            let image =document.getElementById("image")
            image.src =imageurl
}



fetchApi()





















