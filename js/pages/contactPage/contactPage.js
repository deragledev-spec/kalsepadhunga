// initilizing emailjs sdk 

emailjs.init({
  publicKey: "WTQyTaD1Wps3znY9f"
});

const SERVICE_ID = "service_k0qqcgm";
const TEMPLATE_ID = "template_w8u19id";

const form = document.querySelector("#contact-form");

form.addEventListener("submit",async (event)=>{

    event.preventDefault();

    const submitBtn = document.querySelector(".contact-submit");

    try{        
        
        submitBtn.disabled = true;

        submitBtn.querySelector("span").textContent = "Sending..";
        submitBtn.querySelector("svg").style.display = "none";


        const response = await emailjs.sendForm(
            SERVICE_ID,
            TEMPLATE_ID,
            form
        )  

        // clearing all the fields 
        form.reset();
        
        // showing succesfully message
        document.querySelector(".contact-form-status").hidden = false;


        console.log("form : ",form);

        console.log("IDS");
        console.log(SERVICE_ID);
        console.log(TEMPLATE_ID);

        console.log("response staus : ",response.status);
        console.log("full response : ", response);
    } catch(err){
        console.log("Error occured while sending form , Error : ",err)

        console.log("form : ",form);

        console.log("IDS");
        console.log(SERVICE_ID);
        console.log(TEMPLATE_ID);

        console.log("response staus : ",response.status);
        console.log("full response : ", response);
    } finally {
        submitBtn.disabled = false;

        // reseting text and icon transparency
        submitBtn.querySelector("span").textContent = "Send Message";
        submitBtn.querySelector("svg").style.display = "";
        
    }
})