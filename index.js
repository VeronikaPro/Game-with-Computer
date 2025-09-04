const input = document.querySelector('#guess');
const button = document.querySelector('#btn');
const answer = Math.floor(Math.random()*20)+1;

input.addEventListener('keypress', function(e){
    if(e.keyCode===13){
        play();
    }
})


button.addEventListener('click', play);


function play(){
    const inputField = document.querySelector('#guess');
    const userNumber = inputField.value;
    
    if(userNumber < 1||userNumber > 20){
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Enter number from 1 to 20',
            
        }).then(() => {
            inputField.value = "";
        });
}

else if(isNaN(userNumber)){
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'You need enter a number!',
        }).then(() => {
            inputField.value = "";
        }
           
        );
      
}

else{
    if(userNumber < answer){
        Swal.fire('Enter bigger Number',
            'Your PC is still winning')
            .then(() => {
                inputField.value = "";
            });
    }

    else if(userNumber > answer){
        Swal.fire('Enter smaller Number',
            'Your PC is still winning')
            .then(() => {
                inputField.value = "";
            });
    }

    else{
        Swal.fire({
            title: 'Victory!',
           
            imageUrl: 'https://images.unsplash.com/photo-1501743411739-de52ea0ce6a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
            imageWidth: 600,
            imageHeight: 400,
            imageAlt: 'Custom image',
        }).then(() => {
            inputField.value = ";"
        });
    }
}
}

