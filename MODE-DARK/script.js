const icone = document.querySelector('.mode');
icone.addEventListener('click', function(){
    document.body.classList.toggle('mode_dark');
    if(document.body.classList.contains('mode_dark')){
        icone.innerHTML= '<div class="mode">🌙</div>';
    }else{
        icone.innerHTML = '<div class="mode">🌥️</div>'
    }
})