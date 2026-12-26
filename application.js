const form=document.querySelector('#application'),list=document.querySelector('#genres'),status=document.querySelector('#status'),submit=document.querySelector('#submit')
const genres=['Шутеры','Экшен и приключения','Ролевые игры','Стратегии','Гонки и спорт','Головоломки и викторины','Симуляторы и песочницы','Платформеры и аркады']
for(const name of genres){
 const card=document.createElement('article');card.className='genre'
 const head=document.createElement('div');head.className='genre-head'
 const title=document.createElement('h3');title.textContent=name
 const level=document.createElement('select');level.setAttribute('aria-label',name+' · оценка')
 for(const [value,label] of [['neutral','Не указывать'],['strong','Сильная сторона'],['weak','Слабая сторона']]){const o=document.createElement('option');o.value=value;o.textContent=label;level.append(o)}
 const extra=document.createElement('div');extra.className='extra'
 function field(label,placeholder,type){const wrap=document.createElement('label');wrap.textContent=label;const input=document.createElement('input');input.placeholder=placeholder;input.type=type;wrap.append(input);extra.append(wrap);return input}
 const examples=field('Примеры игр','Например, CS2','text');examples.maxLength=160
 const hours=field('Всего часов','0','number');hours.min=0;hours.max=99999;hours.step=.01
 function sync(){const active=level.value!=='neutral';extra.hidden=!active;examples.required=hours.required=active;card.classList.toggle('active',active)}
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
 const data={...Object.fromEntries(new FormData(form)),genres:cards.map((card,i)=>({name:genres[i],level:card.querySelector('select').value,examples:card.querySelectorAll('input')[0].value,hours:card.querySelectorAll('input')[1].value}))}
 submit.disabled=true;status.textContent='Отправляем заявку…'
 try{const response=await fetch('/applications',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!response.ok)throw Error();form.reset();cards.forEach(card=>card.querySelector('select').dispatchEvent(new Event('change')));status.textContent='Заявка сохранена. Спасибо за интерес к Bamboo Cup!'}catch{status.textContent='Не удалось отправить заявку. Проверь поля и попробуй ещё раз.'}finally{submit.disabled=false}
})
form.elements.channel.addEventListener('input',()=>form.elements.channel.setCustomValidity(''))

