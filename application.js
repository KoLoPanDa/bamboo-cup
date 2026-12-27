const form=document.querySelector('#application'),list=document.querySelector('#genres'),status=document.querySelector('#status'),submit=document.querySelector('#submit')
const genreExamples = {
 "Шутеры": [
  "PUBG",
  "Counter-Strike 2"
 ],
 "Экшен и приключения": [
  "GTA V",
  "Red Dead Redemption 2"
 ],
 "Ролевые игры": [
  "Skyrim",
  "Ведьмак 3"
 ],
 "Стратегии": [
  "Civilization VI",
  "Age of Empires II"
 ],
 "Гонки и спорт": [
  "Mario Kart 8 Deluxe",
  "Rocket League"
 ],
 "Головоломки и викторины": [
  "Tetris",
  "Human: Fall Flat"
 ],
 "Симуляторы и песочницы": [
  "Minecraft",
  "Stardew Valley"
 ],
 "Платформеры и аркады": [
  "Super Mario Bros.",
  "Geometry Dash"
 ]
}
const genres = Object.keys(genreExamples)
for(const [index,name] of genres.entries()){
 const card=document.createElement('article');card.className='genre'
 const head=document.createElement('div');head.className='genre-head'
 const title=document.createElement('h3');title.textContent=name
 const level=document.createElement('select');level.setAttribute('aria-label',name+' · оценка')
 for(const [value,label] of [['neutral','Не указывать'],['strong','Сильная сторона'],['weak','Слабая сторона']]){const o=document.createElement('option');o.value=value;o.textContent=label;level.append(o)}
 const extra=document.createElement('div');extra.className='extra'
 const hint=document.createElement('p')
 hint.className='game-hint'
 hint.id='genre-examples-'+index
 hint.textContent='Например: '+genreExamples[name].join(', ')
 const rows=document.createElement('div')
 rows.className='game-rows'
 const add=document.createElement('button')
 add.type='button'
 add.textContent='+ Добавить игру'
 function addRow(focus=false){
  const row=document.createElement('div')
  row.className='game-row'
  function field(caption,type,placeholder){
   const label=document.createElement('label')
   label.textContent=caption
   const input=document.createElement('input')
   input.type=type
   input.placeholder=placeholder
   input.required=true
   label.append(input)
   row.append(label)
   return input
  }
  const game=field('Название игры','text',genreExamples[name][0])
  game.maxLength=100
  game.pattern='.*\\S.*'
  game.setAttribute('aria-describedby',hint.id)
  const hours=field('Часы','number','0')
  hours.min=0
  hours.max=99999
  hours.step=0.01
  const remove=document.createElement('button')
  remove.type='button'
  remove.textContent='Удалить игру'
  remove.addEventListener('click',()=>{
   row.remove()
   sync()
   add.focus()
  })
  row.append(remove)
  rows.append(row)
  if(focus)game.focus()
 }
 function sync(){
  const active=level.value!=='neutral'
  if(active&&!rows.childElementCount)addRow()
  extra.hidden=!active
  card.classList.toggle('active',active)
  for(const input of rows.querySelectorAll('input'))input.disabled=!active
  for(const button of rows.querySelectorAll('button'))button.hidden=rows.childElementCount===1
  add.disabled=rows.childElementCount>=20
 }
 add.addEventListener('click',()=>{addRow(true);sync()})
 extra.append(hint,rows,add)
 level.addEventListener('change',sync);head.append(title,level);card.append(head,extra);list.append(card);sync()
}
const local=location.hostname==='127.0.0.1'&&location.port==='47271'
if(!local){submit.disabled=true;status.textContent='Онлайн-приём заявок пока готовится. Следи за новостями турнира.'}
form.addEventListener('submit',async e=>{
 e.preventDefault();if(!local)return
 const channel=form.elements.channel,login=twitchLogin(channel.value)
 if(!login){channel.setCustomValidity('Укажи ник Twitch или ссылку на канал');channel.reportValidity();return}
 channel.setCustomValidity('');channel.value='twitch.tv/'+login
 const cards=[...list.querySelectorAll('.genre')]
 const data={...Object.fromEntries(new FormData(form)),genres:cards.map((card,i)=>{
  const level=card.querySelector('select').value
  const games=level==='neutral'?[]:Array.from(card.querySelectorAll('.game-row'),row=>({
   title:row.querySelector('input[type=text]').value.trim(),
   hours:row.querySelector('input[type=number]').valueAsNumber
  }))
  return {name:genres[i],level,games}
 })}
 submit.disabled=true;status.textContent='Отправляем заявку…'
 try{const response=await fetch('/applications',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!response.ok)throw Error();form.reset();cards.forEach(card=>card.querySelector('.game-rows').replaceChildren());cards.forEach(card=>card.querySelector('select').dispatchEvent(new Event('change')));status.textContent='Заявка сохранена. Спасибо за интерес к Bamboo Cup!'}catch{status.textContent='Не удалось отправить заявку. Проверь поля и попробуй ещё раз.'}finally{submit.disabled=false}
})
form.elements.channel.addEventListener('input',()=>form.elements.channel.setCustomValidity(''))

