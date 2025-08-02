class Dinogame{
    constructor(){
        this.gamecontainer = document.getElementById('game-container');
        this.dino = document.getElementById('dino');
        this.scoreElement = document.getElementById('score');
        this.gameOverElement = document.getElementById('gameover');
        this.finalscoreElement = document.getElementById('finalscore');
        this.isGameRunning= false;
        this.isjumping= false;
        this.score= 0;
        this.obstacle= [];
        this.obtacleTimer= 0;
        this.gameloop= null;
        this.difficulty= 1;
        this.init();
    }

    init(){
        this.updateescore();
        this.settupEvenListeners();
        this.dino.classList.add('running');

      }

      settupEvenListeners(){
        document.addEventListener('keydown', (e)=>{
            if(e.code === 'space' || e.code === 'arrowUp'){
                e.preventDefault(); 
                if(!this.isGameRunning){
                    this.startGame();
                }else{
                    this.jump();
                }
            }
            if(e.code === 'keyR' && !this.isGameRunning){
                this.resethighscore();
            }
        })
        this.gamecontainer.addEventListener('touchstart', (e)=>{
        e.preventDefault();
        if(!this.isGameRunning){
            this.startGame();
        }else{
            this.jump();
        }
        })
        document.addEventListener('touchend', (e)=>{
            e.preventDefault();
        },{passive:false});

        window.addEventListener('blur', ()=>{
            if(this.isGameRunning){
                this.pauseGame();
            }
        })

       window.addEventListener('focus',()=>{
        if(this.isGameRunning){
            this.resumeGame();
        }
       })

      }
      startGame(){
        this.isGameRunning =true;
        this.score= 0;
        this.gamespeed= 4;
        this.difficultyLevel= 1;
        this.obstacules= [];
        this.obtacleTimer= 0;
        this.gameOverElement.style.display= 'none';
        this.finalscoreElement.textContent= '';
        this.dino.classList.add('running')
        this.dino.classList.remove('jumping');

        document.querySelectorAll('.cactus').forEach(cactus=> cactus.remove());


        this.querySelectorAll('.paused').forEach(el=>{
            el.classList.remove('paused');
        });
          

        this.gameloop= setInterval(()=>this.update(), 20);
        if(navigator.vibrate){
            navigator.vibrate(50);
        }
        }
        jump(){
            if(!this.isjumping && this.isGameRunning){
                this.isjumping = true;
                this.dino.classList.add ('jumping');
                if(navigator.vibrate){
                    navigator.vibrate(50);
                }
            }
        }
}