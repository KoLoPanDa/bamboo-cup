const stories = [
 ['zherebyovka_panda_ochki','16 декабря','Жеребьёвка','16 стримеров, 8 дуэтов. Случай решает, кто станет напарником.'],
 ['duo_protiv_duo','19 декабря','Групповой этап','Две группы по четыре команды. Каждая пара встречается со всеми соперниками своей группы.'],
 ['finalny_den_season0','20 декабря','Финальный день','Полуфиналы, матч за бронзу и финал. Серии до двух побед.'],
 ['04_map_pool','CS2 • Wingman','Карты сезона','На этих картах дуэты разыгрывали путёвки в плей-офф.'],
 ['00_poster_green_refresh','Season 0','Афиша турнира','Бамбуковая перестрелка. Первый турнир Bamboo Cup.']
]

document.querySelector('#profile').onclick=()=>document.querySelector('#awards').showModal()
const poster = document.querySelector('#poster')
function showPoster(i){
 const image = poster.querySelector('img')
 image.src = ''+stories[i][0]+'.webp'
 image.alt = stories[i][2]
 poster.showModal()
}
document.querySelectorAll('[data-index]').forEach(button=>button.onclick=()=>showPoster(button.dataset.index))
document.querySelectorAll('.close').forEach(button=>button.onclick=()=>button.closest('dialog').close())
