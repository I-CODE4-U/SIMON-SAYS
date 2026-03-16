let colors = ['red','yellow','blue','green'];


function index()
{
    let idx = Math.floor(Math.random() * 4);
    return idx;
}
let i = null;

let game = [];
let lv = 0;
let up = true;
let btns = document.querySelectorAll(".box");
let col = document.querySelector("#newc");
let lvl = document.querySelector("#level");
let bt = document.querySelector("button");
bt.addEventListener("click",function()
{
    if (game.length == 0)
    {
        let c = colors[index()];
        col.innerText = c;
        lv += 1;
        lvl.innerText = `LEVEL : ${lv}`;
        game.push(c);
        let ll = document.getElementById(c);
        ll.classList.add('flash2');
        setTimeout(() => {ll.classList.remove('flash2')},100);
        console.log(game);
        i = 0;
        bt.remove();
    }
});


for(btn of btns)
    {
        btn.addEventListener("click",function()
    {
        this.classList.add('flash');
        setTimeout(() => {this.classList.remove('flash')},100);

        if (game.length > 0)
        {
            up = true;
            if(this.id != game[i])
            {
                col.innerText = "GAME OVER";
                lvl.innerText = `YOUR FINAL SCORE IS ${lv}`;
                lv = 0;
                console.log(game);
                game = [];
            }
            else
            {
                if (i == game.length - 1)
                {
                    i = 0;
                    c = colors[index()]
                    col.innerText = c;
                    lv += 1;
                    lvl.innerText = `LEVEL : ${lv}`;
                    game.push(c);
                    up = false;
                }
                if (up == true)
                {
                    i++;
                }
            }
        }
    })
}


