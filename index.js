let video = document.querySelector("video");
let recordBtnCont = document.querySelector(".record-btn-cont");
let recordBtn = document.querySelector(".record-btn");
let captureBtnCont = document.querySelector(".capture-btn-cont") ;
let captureBtn = document.querySelector(".capture-btn");
let transparentColor = "transparent";
let filterLayer = document.querySelector(".filter-layer");

let recordFlag = false;

let recorder; // store undefined
let chunks = [];  // media data  is stored in chunks

let constraints={
    audio:false,
    video:true,
}
// // navigator is a gloabl obj where this gives info abouot browser
navigator.mediaDevices.getUserMedia(constraints)
.then((stream) => {
    video.srcObject = stream;

    recorder = new MediaRecorder(stream);
    recorder.addEventListener("start",(e)=>{
        chunks=[];
        console.log("Recording started");
    })
    recorder.addEventListener("dataavailable",(e)=>{
        chunks.push(e.data);
    })
    recorder.addEventListener("stop",(e)=>{
        // convert the media chunks data to video
        let blob = new Blob(chunks,{ type: "video/mp4"});
        let videoURL = URL.createObjectURL(blob);
        let a = document.createElement('a');
        a.href = videoURL;
        a.download = `recording_${new Date().getTime()}.mp4`;
        a.click();
        console.log("Recording saved");
    })

    recordBtnCont.addEventListener("click",(e)=>{
        if(!recorder) return;

        recordFlag = !recordFlag;
        if(recordFlag){ // start
            recorder.start();
            recordBtn.classList.add("scale-record");
            startTimer();
            console.log("Record button clicked - Starting");
        }else{//stop
                recorder.stop();
                recordBtn.classList.remove("scale-record");
                stopTimer();
                console.log("Record button clicked - Stopping");
        }
    })
})
.catch((error) => {
    console.error("Error accessing media devices:", error);
    alert("Please allow access to camera to use this application");
});
// video is actually captured as chunks, but what these chunks will have?
// each chunk will be having a frame, image is actually a frame

captureBtnCont.addEventListener("click",(e)=>{
    try {
        captureBtnCont.classList.add("scale-capture");// adding animations

        if(!video || !video.videoWidth || !video.videoHeight) {
            alert("Video not ready. Please wait a moment and try again.");
            return;
        }

        let canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        let tool = canvas.getContext("2d");
        // Draw video frame first
        tool.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Apply filter overlay if not transparent
        if(transparentColor !== "transparent"){
            tool.fillStyle = transparentColor;
            tool.globalAlpha = 0.3;
            tool.fillRect(0, 0, canvas.width, canvas.height);
            tool.globalAlpha = 1.0;
        }
        
        // Get the image data AFTER drawing
        let imageURL = canvas.toDataURL("image/jpeg");

        let a = document.createElement('a');
        a.href = imageURL;
        a.download = `Image_${new Date().getTime()}.jpeg`;
        a.click();
        console.log("Image captured successfully");

        //remove animations
        setTimeout(()=>{
            captureBtn.classList.remove("scale-capture");
        },500);
    } catch(error) {
        console.error("Error capturing image:", error);
        alert("Error capturing image. Please try again.");
        captureBtn.classList.remove("scale-capture");
    }
})

//filtering logic
let filter = document.querySelector(".filter-layer");

let allFilter = document.querySelectorAll(".filter");
allFilter.forEach((filterElem)=>{
    filterElem.addEventListener("click",(e)=>{
        // Remove previous active filter
        document.querySelectorAll(".filter").forEach(f => f.classList.remove("active-filter"));
        filterElem.classList.add("active-filter");
        
        //get style
        transparentColor = getComputedStyle(filterElem).getPropertyValue("background-color");
        filter.style.backgroundColor = transparentColor;
        filter.style.mixBlendMode = "color";
        filter.style.opacity = "0.4";
    })
});

// Reset filter to transparent
let resetFilterBtn = document.querySelector(".filter.transparent");
if(resetFilterBtn) {
    resetFilterBtn.addEventListener("click", (e) => {
        filter.style.opacity = "0";
        transparentColor = "transparent";
    });
}





















let timerID;
let counter = 0;// Represents total seconds
let timer = document.querySelector(".timer");
function startTimer(){
    timer.style.display = "block";
    function displayTimer(){
        /*
            How to caluculate the time is that
            1) Initialize a variable that actually stores no.of seconds
            2) when ever this function displayTimer is called then we need to increment the
             counter variable , as each call of this function is considered as
             1sec in regular time. Why? because we need to get the actual time when
             this thing needs counted.
            How to count Hours, Minutes & Seconds?
            counter = 3725
            we know 1hr = 3600 seconds ,
            to count 1hr using counter value, we use '/(division operator)' btw 
            counter and 3600 sec. division operator is used to perform floor divison
            3725/3600 = >1
            remainder 3725%3600 =>no.of minutes in seconds , so we need to convert back
            to minutes, 1minute = 60seconds
        
        */
       let totalSeconds = counter;
       let hours = Number.parseInt(totalSeconds / 3600);
       totalSeconds = totalSeconds % 3600;
        let minutes = Number.parseInt(totalSeconds / 60);
        totalSeconds= totalSeconds % 60;
        let seconds = totalSeconds;

        hours = (hours < 10) ? `0${hours}`:hours;
        minutes = (minutes < 10) ? `0${minutes}` : minutes;
        seconds = (seconds < 10) ? `0${seconds}` : seconds;

        timer.innerText = `${hours}:${minutes}:${seconds}`;
       
        counter++;
    }
    timerID= setInterval(displayTimer,1000);//we are calling this function displayTimer()
}
function stopTimer(){
    clearInterval(timerID);
    timer.innerText = "00:00:00";
    timer.style.display="none";
}