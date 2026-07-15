const startBtn = document.querySelector("#start");
const pauseBtn = document.querySelector("#pause");
const resumeBtn = document.querySelector("#resume");
const stopBtn = document.querySelector("#stop");


// Video and download
const preview = document.querySelector("#preview");
const downloadBtn = document.querySelector("#download");


let screenStream;
let audioStream;
let recorder;
let chunks = [];



// START BUTTON

startBtn.addEventListener("click", async()=>{
    startBtn.style.opacity="0.2";
    pauseBtn.style.opacity="1";
    resumeBtn.style.opacity="1";

    try{

        chunks = [];


        // 1. Screen permission
        screenStream = await navigator.mediaDevices.getDisplayMedia({
            video:true
        });



        // 2. Microphone permission
        audioStream = await navigator.mediaDevices.getUserMedia({
            audio:true
        });



        // 3. Combine screen + mic

        let combinedStream = new MediaStream([
            ...screenStream.getVideoTracks(),
            ...audioStream.getAudioTracks()
        ]);



        // 4. Create recorder

        recorder = new MediaRecorder(combinedStream);



        // 5. Store video data

        recorder.ondataavailable = (event)=>{

            if(event.data.size > 0){
                chunks.push(event.data);
            }

        };



        // 6. When stop clicked

        recorder.onstop = ()=>{


            let blob = new Blob(chunks,{
                type:"video/webm"
            });



            let url = URL.createObjectURL(blob);



            // Show preview

            preview.src = url;



            // Enable download

            downloadBtn.href = url;

            downloadBtn.download = "recording.webm";

            downloadBtn.innerHTML="Download Recording";



        };



        // Start recording

        recorder.start();


        console.log("Recording Started");


    }

    catch(error){

        console.log(error);

    }

});





// PAUSE

pauseBtn.addEventListener("click",()=>{
    pauseBtn.style.opacity="0.2";
    resumeBtn.style.opacity="1";

    if(recorder.state==="recording"){

        recorder.pause();

        console.log("Paused");

    }

});





// RESUME

resumeBtn.addEventListener("click",()=>{
    resumeBtn.style.opacity="0.2";
    pauseBtn.style.opacity="1";

    if(recorder.state==="paused"){

        recorder.resume();

        console.log("Resumed");

    }

});





// STOP

stopBtn.addEventListener("click",()=>{


    if(recorder){

        recorder.stop();


        screenStream.getTracks().forEach(track=>{
            track.stop();
        });


        audioStream.getTracks().forEach(track=>{
            track.stop();
        });



        console.log("Stopped");

    }


});

















