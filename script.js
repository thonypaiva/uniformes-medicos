const WHATSAPP=""; // Número con código de país, sin + ni espacios. Ej: 51XXXXXXXXX
const C=[{"n": "Cardiología", "m": ["Rojo", "Azul marino", "Lila"], "x": ["0%", "50%", "100%"], "img": "img/cardiologia.jpg"}, {"n": "Cirugía y quirófano", "m": ["Turquesa", "Azul marino", "Lila"], "x": ["0%", "50%", "100%"], "img": "img/cirugia_y_quirofano.jpg"}, {"n": "Emergencias y urgencias", "m": ["Rojo", "Azul marino", "Lila"], "x": ["0%", "50%", "100%"], "img": "img/emergencias.jpg"}, {"n": "Geriatría", "m": ["Golden Care", "Senior Plus", "Vida Plena"], "x": ["0%", "50%", "100%"], "img": "img/geriatria.jpg"}, {"n": "Laboratorio clínico", "m": ["Morado", "Azul marino", "Lila"], "x": ["0%", "50%", "100%"], "img": "img/laboratorio.jpg"}, {"n": "Neonatología", "m": ["Lila", "Rosado", "Azul marino"], "x": ["0%", "50%", "100%"], "img": "img/neonatologia.jpg"}, {"n": "Odontología", "m": ["Azul marino", "Lila", "Rosado"], "x": ["0%", "50%", "100%"], "img": "img/odontologia.jpg"}, {"n": "Oftalmología", "m": ["Visión Care", "Eye Pro", "Visual Kids"], "x": ["0%", "50%", "100%"], "img": "img/oftalmologia.jpg"}, {"n": "Oncología", "m": ["Lila", "Rosado", "Azul marino"], "x": ["0%", "50%", "100%"], "img": "img/oncologia.jpg"}, {"n": "Pediatría", "m": ["Tierno Care", "DinoKids", "Magic Kids"], "x": ["0%", "50%", "100%"], "img": "img/pediatria.jpg"}], P=95, cart=[], $=id=>document.getElementById(id);
C.forEach((c,i)=>{
 $('nav').insertAdjacentHTML('beforeend',`<a href="#c${i}">${c.n}</a>`);
 $('list').insertAdjacentHTML('beforeend',`<article id="c${i}"><div class="shot"><img src="${c.img}" alt="Colección ${c.n}" loading="lazy"></div><div class="info">
 <div class="row"><h3>${c.n}</h3><span class="price">S/ ${P}</span></div>
 <nav>${c.m.map((m,j)=>`<button class="chip" aria-pressed="false" data-j="${j}">${m}</button>`).join('')}<button class="chip" data-j="-1">Ver los 3</button></nav>
 <div class="row"><label>Talla <select><option>S</option><option selected>M</option><option>L</option><option>XL</option></select></label><button class="btn add">Agregar al pedido</button></div></div></article>`);
 const a=$('c'+i), shot=a.querySelector('.shot'), img=shot.firstChild; let sel=-1;
 a.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b)return;
  if(b.dataset.j){sel=+b.dataset.j;shot.classList.toggle('z',sel>=0);img.style.objectPosition=sel<0?'center':c.x[sel];
   a.querySelectorAll('.chip').forEach(k=>k.setAttribute('aria-pressed',k.dataset.j==sel&&sel>=0))}
  else if(sel<0){b.textContent='Primero elige un modelo';setTimeout(()=>b.textContent='Agregar al pedido',1800)}
  else{cart.push(`${c.n}, ${c.m[sel]}, talla ${a.querySelector('select').value}`);draw()}
 });
});
function draw(){
 $('items').innerHTML=cart.map((t,i)=>`<li class="row"><span>${t}</span><button data-i="${i}">Quitar</button></li>`).join('');
 const s=cart.length*P;
 $('total').textContent=cart.length?`Total: S/ ${s} (sin envío)`:'Tu pedido está vacío';
 const msg=cart.length?`Hola Nurse Style, quiero pedir:\n- ${cart.join('\n- ')}\nTotal: S/ ${s} (sin envío)`:'Hola Nurse Style, quiero información sobre los uniformes.';
 $('wa').href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}
$('items').onclick=e=>{if(e.target.dataset.i){cart.splice(+e.target.dataset.i,1);draw()}};
draw();
