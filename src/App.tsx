// @ts-nocheck
import { useState, useRef, useEffect } from 'react'
import './App.css'

const C = {
  bg:'#FAF7F4', card:'#FFFFFF', cream:'#F0E8DF', border:'#E5DDD5',
  brown:'#1E0F05', muted:'#9B8B7E', gold:'#C8964E', green:'#3D7A5A', red:'#C0392B',
}

const SYRUPS = [
  'Ваниль','Карамель','Лесной орех','Кокос','Малина','Клубника',
  'Лаванда','Мята','Ирландский крем','Тоффи','Имбирь','Корица',
].map((name,i)=>({id:'s'+(i+1),name,price:40}))

const CATEGORIES = ['Классика','Не кофе','Сезонные','Авторские','К кофе']

const PRODUCTS = [
  {id:1,cat:'Классика',name:'Капучино',desc:'Эспрессо, молоко, молочная пена',img:'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80',vols:[{ml:'200мл',p:200},{ml:'300мл',p:220},{ml:'400мл',p:260}],extras:[{id:'oat',name:'Овсяное молоко',price:60},{id:'shot',name:'Шот эспрессо',price:70}]},
  {id:2,cat:'Классика',name:'Латте',desc:'Эспрессо, молоко, молочная пена',img:'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=600&q=80',vols:[{ml:'200мл',p:190},{ml:'300мл',p:210},{ml:'400мл',p:250}],extras:[{id:'oat',name:'Овсяное молоко',price:60},{id:'shot',name:'Шот эспрессо',price:70}]},
  {id:3,cat:'Классика',name:'Американо',desc:'Эспрессо с горячей водой',img:'https://images.unsplash.com/photo-1580933073521-dc49ac0d4e6a?w=600&q=80',vols:[{ml:'150мл',p:150},{ml:'250мл',p:170},{ml:'350мл',p:190}],extras:[]},
  {id:4,cat:'Классика',name:'Раф',desc:'Эспрессо, сливки, ванильный сахар',img:'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=600&q=80',vols:[{ml:'300мл',p:250},{ml:'400мл',p:280}],extras:[{id:'shot',name:'Шот эспрессо',price:70}]},
  {id:5,cat:'Классика',name:'Флэт Уайт',desc:'Двойной эспрессо с молоком',img:'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=600&q=80',vols:[{ml:'150мл',p:190},{ml:'200мл',p:210}],extras:[{id:'oat',name:'Овсяное молоко',price:60}]},
  {id:6,cat:'Классика',name:'Эспрессо',desc:'Классический двойной эспрессо',img:'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&q=80',vols:[{ml:'60мл',p:130}],extras:[{id:'shot',name:'Доп. шот',price:50}]},
  {id:7,cat:'Классика',name:'Кортадо',desc:'Эспрессо с небольшим кол-вом молока',img:'https://images.unsplash.com/photo-1519082274554-1ca37a3ea01b?w=600&q=80',vols:[{ml:'100мл',p:170}],extras:[{id:'oat',name:'Овсяное молоко',price:60}]},
  {id:8,cat:'Не кофе',name:'Матча Латте',desc:'Церемониальная матча, молоко',img:'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&q=80',vols:[{ml:'250мл',p:240},{ml:'350мл',p:270}],extras:[{id:'oat',name:'Овсяное молоко',price:60}]},
  {id:9,cat:'Не кофе',name:'Какао',desc:'Натуральное какао с молоком',img:'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=600&q=80',vols:[{ml:'250мл',p:200},{ml:'350мл',p:230}],extras:[{id:'oat',name:'Овсяное молоко',price:60}]},
  {id:10,cat:'Не кофе',name:'Чай',desc:'Ассам, Эрл Грей, Зелёный, Мятный',img:'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80',vols:[{ml:'300мл',p:150},{ml:'400мл',p:180}],extras:[{id:'honey',name:'Мёд',price:30},{id:'milk',name:'Молоко',price:30}]},
  {id:11,cat:'Не кофе',name:'Раф на матче',desc:'Матча, сливки, ванильный сахар',img:'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?w=600&q=80',vols:[{ml:'300мл',p:280},{ml:'400мл',p:310}],extras:[{id:'oat',name:'Овсяное молоко',price:60}]},
  {id:12,cat:'Сезонные',name:'Тыквенный Латте',desc:'Эспрессо, тыквенное пюре, молоко, специи',img:'https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=600&q=80',vols:[{ml:'300мл',p:280},{ml:'400мл',p:310}],extras:[{id:'oat',name:'Овсяное молоко',price:60},{id:'cream',name:'Взбитые сливки',price:50}]},
  {id:13,cat:'Сезонные',name:'Пряный Раф',desc:'Эспрессо, сливки, корица, кардамон, мёд',img:'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=600&q=80',vols:[{ml:'300мл',p:290},{ml:'400мл',p:320}],extras:[{id:'shot',name:'Шот эспрессо',price:70}]},
  {id:14,cat:'Сезонные',name:'Ягодный Матча',desc:'Матча, молоко, малиновое пюре',img:'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=600&q=80',vols:[{ml:'300мл',p:300},{ml:'400мл',p:330}],extras:[{id:'oat',name:'Овсяное молоко',price:60}]},
  {id:15,cat:'Авторские',name:'Grain Special',desc:'Наш фирменный: эспрессо, кокос, кардамон',img:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',vols:[{ml:'250мл',p:320},{ml:'350мл',p:360}],extras:[{id:'oat',name:'Овсяное молоко',price:60}]},
  {id:16,cat:'Авторские',name:'Банановый Раф',desc:'Эспрессо, сливки, карамель, банан',img:'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80',vols:[{ml:'300мл',p:290},{ml:'400мл',p:320}],extras:[{id:'shot',name:'Шот эспрессо',price:70}]},
  {id:17,cat:'Авторские',name:'Чёрный лимон',desc:'Холодный американо, лимон, мёд, розмарин',img:'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80',vols:[{ml:'350мл',p:270}],extras:[]},
  {id:18,cat:'К кофе',food:true,name:'Круассан',desc:'Масляный, слоёный',img:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80',vols:[{ml:'1 шт',p:120}],extras:[]},
  {id:19,cat:'К кофе',food:true,name:'Чизкейк',desc:'Классический New York',img:'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80',vols:[{ml:'1 шт',p:250}],extras:[]},
  {id:20,cat:'К кофе',food:true,name:'Маффин',desc:'Черничный / шоколадный на выбор',img:'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600&q=80',vols:[{ml:'1 шт',p:150}],extras:[]},
  {id:21,cat:'К кофе',food:true,name:'Печенье',desc:'Домашнее с шоколадной крошкой',img:'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&q=80',vols:[{ml:'1 шт',p:80}],extras:[]},
  {id:22,cat:'К кофе',food:true,name:'Авокадо тост',desc:'Авокадо, яйцо пашот, специи',img:'https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=600&q=80',vols:[{ml:'1 шт',p:290}],extras:[]},
]

// ── BOTTOM NAV ────────────────────────────────────────────────
function BottomNav({active,onTab}){
  const tabs=[{id:'menu',label:'Меню',icon:'☕'},{id:'orders',label:'Заказы',icon:'🧾'},{id:'profile',label:'Профиль',icon:'👤'}]
  return(
    <div style={{display:'flex',borderTop:`1px solid ${C.border}`,background:C.card,paddingBottom:16,paddingTop:10,flexShrink:0}}>
      {tabs.map(t=>(
        <button key={t.id} onClick={()=>onTab(t.id)} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',gap:3,background:'none',border:'none',cursor:'pointer'}}>
          <span style={{fontSize:22,opacity:active===t.id?1:0.35}}>{t.icon}</span>
          <span style={{fontSize:10,color:active===t.id?C.brown:C.muted,fontWeight:active===t.id?700:500}}>{t.label}</span>
        </button>
      ))}
    </div>
  )
}

// ── SPLASH ────────────────────────────────────────────────────
function SplashScreen({onStart}){
  return(
    <div style={{flex:1,position:'relative',display:'flex'}}>
      <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=90" alt="" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}}/>
      <div style={{position:'absolute',inset:0,background:'rgba(18,8,2,0.58)'}}/>
      <div style={{position:'relative',flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'flex-end',padding:'0 32px 56px'}}>
        <span style={{fontSize:28,color:'rgba(255,255,255,0.6)',marginBottom:10}}>✦</span>
        <div style={{fontSize:52,fontWeight:900,color:'#fff',textAlign:'center',letterSpacing:5,lineHeight:1.1}}>GRAIN<br/>CUP</div>
        <div style={{fontSize:10,color:'rgba(255,255,255,0.65)',letterSpacing:3.5,marginTop:8,marginBottom:56}}>COFFEE ROASTERS</div>
        <div style={{fontSize:22,color:'#fff',textAlign:'center',lineHeight:1.5,marginBottom:32}}>Хороший день<br/>начинается с кофе</div>
        <button onClick={onStart} style={{...S.bigBtn,width:'100%'}}><span style={S.bigBtnTxt}>Войти и сделать заказ</span></button>
      </div>
    </div>
  )
}

// ── AUTH ──────────────────────────────────────────────────────
function AuthScreen({onAuth}){
  const [step,setStep]=useState('phone')
  const [phone,setPhone]=useState('')
  const [code,setCode]=useState('')
  const doPhone=()=>{if(phone.replace(/\D/g,'').length>=10)setStep('code')}
  const doCode=()=>{
    if(code.length===4){
      const d=phone.replace(/\D/g,'').slice(-10)
      onAuth({name:'Гость',phone:`+7 ${d.slice(0,3)} ${d.slice(3,6)}-${d.slice(6,8)}-${d.slice(8)}`})
    }
  }
  return(
    <div className="scroll-y" style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'60px 32px',gap:8}}>
      <div style={{fontSize:32,color:C.brown}}>✦</div>
      <div style={{fontSize:22,fontWeight:900,color:C.brown,letterSpacing:4}}>GRAIN CUP</div>
      <div style={{fontSize:9,color:C.muted,letterSpacing:3,marginBottom:40}}>COFFEE ROASTERS</div>
      {step==='phone'?(
        <>
          <div style={{fontSize:26,fontWeight:800,color:C.brown,alignSelf:'flex-start'}}>Добро пожаловать</div>
          <div style={{fontSize:13,color:C.muted,alignSelf:'flex-start',marginBottom:16}}>Введите номер телефона для входа</div>
          <div style={{display:'flex',alignItems:'center',border:`1.5px solid ${C.border}`,borderRadius:14,padding:'0 16px',height:56,width:'100%',background:C.card}}>
            <span style={{fontSize:17,fontWeight:600,color:C.brown,marginRight:8}}>+7</span>
            <input type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="999 123-45-67" maxLength={15} autoFocus style={{flex:1,fontSize:17,color:C.brown,border:'none',background:'transparent',outline:'none'}}/>
          </div>
          <button onClick={doPhone} disabled={phone.replace(/\D/g,'').length<10} style={{...S.bigBtn,width:'100%',marginTop:12,opacity:phone.replace(/\D/g,'').length<10?0.4:1}}>
            <span style={S.bigBtnTxt}>Получить код</span>
          </button>
        </>
      ):(
        <>
          <button onClick={()=>setStep('phone')} style={{alignSelf:'flex-start',color:C.gold,fontWeight:600,fontSize:15,cursor:'pointer',background:'none',border:'none',marginBottom:16}}>‹ Изменить номер</button>
          <div style={{fontSize:26,fontWeight:800,color:C.brown,alignSelf:'flex-start'}}>Введите код</div>
          <div style={{fontSize:13,color:C.muted,alignSelf:'flex-start',marginBottom:16}}>Отправили SMS на +7 {phone}</div>
          <input type="text" inputMode="numeric" value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,'').slice(0,4))} placeholder="0000" autoFocus style={{border:`1.5px solid ${C.border}`,borderRadius:14,height:72,width:'100%',fontSize:36,fontWeight:700,color:C.brown,background:C.card,textAlign:'center',letterSpacing:16,outline:'none'}}/>
          <button onClick={doCode} disabled={code.length<4} style={{...S.bigBtn,width:'100%',marginTop:12,opacity:code.length<4?0.4:1}}>
            <span style={S.bigBtnTxt}>Войти</span>
          </button>
          <span style={{color:C.muted,fontSize:13,marginTop:12}}>Отправить повторно через 59 сек</span>
        </>
      )}
    </div>
  )
}

// ── SYRUP MODAL (свайп вниз чтобы закрыть) ───────────────────
function SyrupModal({visible,selected,onConfirm,onClose}){
  const [temp,setTemp]=useState(selected)
  const startY=useRef(0)
  const [slideY,setSlideY]=useState(0)
  useEffect(()=>{if(visible){setTemp(selected);setSlideY(0)}},[visible])
  if(!visible)return null
  const onTS=e=>{startY.current=e.touches[0].clientY}
  const onTM=e=>{const dy=e.touches[0].clientY-startY.current;if(dy>0)setSlideY(dy)}
  const onTE=e=>{const dy=e.changedTouches[0].clientY-startY.current;if(dy>90){setSlideY(0);onClose()}else setSlideY(0)}
  return(
    <div style={S.overlay} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{...S.sheet,transform:`translateY(${slideY}px)`,transition:slideY===0?'transform 0.2s':'none'}}>
        <div onTouchStart={onTS} onTouchMove={onTM} onTouchEnd={onTE} style={{padding:'14px 22px 4px',cursor:'grab'}}>
          <div style={{width:40,height:4,background:C.border,borderRadius:2,margin:'0 auto 14px'}}/>
          <div style={{fontSize:19,fontWeight:800,color:C.brown}}>Выбрать сироп</div>
          <div style={{fontSize:11,color:C.muted,marginTop:3,marginBottom:8}}>12 вкусов · 40 ₽ · потяни вниз чтобы закрыть</div>
        </div>
        <div className="scroll-y" style={{maxHeight:360}}>
          <button onClick={()=>setTemp(null)} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'14px 22px',background:!temp?C.cream:'transparent',width:'100%',border:'none',cursor:'pointer'}}>
            <div style={{display:'flex',alignItems:'center',gap:16}}>
              <div style={{...S.radio,...(!temp&&{borderColor:C.brown})}}>{!temp&&<div style={S.radioDot}/>}</div>
              <span style={{fontSize:15,color:C.brown,fontWeight:!temp?700:500}}>Без сиропа</span>
            </div>
            <span style={{fontSize:14,color:C.muted,fontWeight:600}}>—</span>
          </button>
          <div style={{height:1,background:C.border,margin:'4px 22px'}}/>
          {SYRUPS.map(sy=>{
            const on=temp?.id===sy.id
            return(
              <button key={sy.id} onClick={()=>setTemp(sy)} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'14px 22px',background:on?C.cream:'transparent',width:'100%',border:'none',cursor:'pointer'}}>
                <div style={{display:'flex',alignItems:'center',gap:16}}>
                  <div style={{...S.radio,...(on&&{borderColor:C.brown})}}>{on&&<div style={S.radioDot}/>}</div>
                  <span style={{fontSize:15,color:C.brown,fontWeight:on?700:500}}>{sy.name}</span>
                </div>
                <span style={{fontSize:14,color:on?C.gold:C.muted,fontWeight:on?700:600}}>+{sy.price} ₽</span>
              </button>
            )
          })}
          <div style={{height:8}}/>
        </div>
        <div style={{padding:'12px 20px 0'}}>
          <button onClick={()=>{onConfirm(temp);onClose()}} style={{...S.bigBtn,width:'100%'}}>
            <span style={S.bigBtnTxt}>{temp?`${temp.name}  •  +${temp.price} ₽`:'Без сиропа'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

// ── SWIPEABLE CART ITEM (свайп влево — удалить) ───────────────
function SwipeCartItem({item,idx,onDelete,onQtyChange}){
  const [offset,setOffset]=useState(0)
  const startX=useRef(0)
  const REVEAL=76
  const onTS=e=>{startX.current=e.touches[0].clientX}
  const onTM=e=>{
    const dx=e.touches[0].clientX-startX.current
    const base=offset<-REVEAL/2?-REVEAL:0
    setOffset(Math.max(Math.min(base+dx,0),-REVEAL))
  }
  const onTE=()=>setOffset(offset<-REVEAL/2?-REVEAL:0)
  const close=()=>setOffset(0)
  return(
    <div style={{position:'relative',borderBottom:`1px solid ${C.border}`}}>
      <div style={{position:'absolute',right:0,top:0,bottom:0,width:REVEAL,background:C.red,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:2}}>
        <button onClick={()=>{setOffset(-400);setTimeout(onDelete,200)}} style={{display:'flex',flexDirection:'column',alignItems:'center',background:'none',border:'none',cursor:'pointer'}}>
          <span style={{fontSize:20}}>🗑</span>
          <span style={{color:'#fff',fontSize:11,fontWeight:700}}>Удалить</span>
        </button>
      </div>
      <div onTouchStart={onTS} onTouchMove={onTM} onTouchEnd={onTE}
        style={{display:'flex',alignItems:'center',padding:'14px 20px',background:C.bg,transform:`translateX(${offset}px)`,transition:(offset===0||offset===-REVEAL)?'transform 0.2s':'none'}}>
        <img src={item.product.img} alt="" style={{width:68,height:68,borderRadius:12,objectFit:'cover',flexShrink:0}}/>
        <div style={{flex:1,marginLeft:14,minWidth:0}}>
          <div style={{fontSize:15,fontWeight:700,color:C.brown}}>{item.product.name}</div>
          <div style={{fontSize:11,color:C.muted,marginTop:3,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>
            {item.volume.ml}{item.syrup?`  ·  ${item.syrup.name}`:''}{item.extras.length?`  ·  ${item.extras.map(e=>e.name).join(', ')}`:''}</div>
          <div style={{fontSize:14,fontWeight:700,color:C.brown,marginTop:4}}>{item.price} ₽</div>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:8,flexShrink:0}}>
          <button onClick={()=>{close();onQtyChange(idx,item.qty-1)}} style={S.qtyBtn}><span style={S.qtyBtnTxt}>−</span></button>
          <span style={{fontSize:15,fontWeight:700,color:C.brown,minWidth:22,textAlign:'center'}}>{item.qty}</span>
          <button onClick={()=>{close();onQtyChange(idx,item.qty+1)}} style={S.qtyBtn}><span style={S.qtyBtnTxt}>+</span></button>
        </div>
      </div>
    </div>
  )
}

// ── PRODUCT SCREEN ────────────────────────────────────────────
function ProductScreen({product,onBack,onAddToCart}){
  const [volIdx,setVolIdx]=useState(0)
  const [extras,setExtras]=useState({})
  const [syrup,setSyrup]=useState(null)
  const [showSyrups,setShowSyrups]=useState(false)
  const vol=product.vols[volIdx]
  const eAmt=product.extras.filter(e=>extras[e.id]).reduce((s,e)=>s+e.price,0)
  const total=vol.p+eAmt+(syrup?.price||0)
  return(
    <div style={{flex:1,display:'flex',flexDirection:'column',background:C.bg,overflow:'hidden'}}>
      <div style={{height:300,position:'relative',flexShrink:0}}>
        <img src={product.img} alt="" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
        <div style={{position:'absolute',inset:0,background:'rgba(0,0,0,0.18)'}}/>
        <button onClick={onBack} style={{position:'absolute',top:20,left:16,width:42,height:42,borderRadius:21,background:'rgba(255,255,255,0.28)',display:'flex',alignItems:'center',justifyContent:'center',border:'none',cursor:'pointer'}}>
          <span style={{color:'#fff',fontSize:30,lineHeight:1}}>‹</span>
        </button>
        <button style={{position:'absolute',top:20,right:16,width:42,height:42,borderRadius:21,background:'rgba(255,255,255,0.28)',display:'flex',alignItems:'center',justifyContent:'center',border:'none',cursor:'pointer'}}>
          <span style={{color:'#fff',fontSize:20}}>♡</span>
        </button>
      </div>
      <div className="scroll-y">
        <div style={S.pdBlock}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
            <span style={{fontSize:24,fontWeight:800,color:C.brown,flex:1,marginRight:10}}>{product.name}</span>
            <span style={{fontSize:22,fontWeight:700,color:C.brown}}>{total} ₽</span>
          </div>
          <div style={{fontSize:13,color:C.muted,marginTop:5}}>{product.desc}</div>
        </div>
        <div style={S.pdBlock}>
          <div style={S.blockLabel}>{product.food?'Порция':'Объём'}</div>
          <div style={{display:'flex',gap:10}}>
            {product.vols.map((v,i)=>(
              <button key={v.ml} onClick={()=>setVolIdx(i)} style={{flex:1,padding:'13px 0',borderRadius:14,border:`1.5px solid ${i===volIdx?C.brown:C.border}`,background:i===volIdx?C.brown:C.card,display:'flex',flexDirection:'column',alignItems:'center',cursor:'pointer'}}>
                <span style={{fontSize:13,fontWeight:600,color:i===volIdx?'#fff':C.muted}}>{v.ml}</span>
                <span style={{fontSize:14,fontWeight:700,color:i===volIdx?'#fff':C.brown,marginTop:3}}>{v.p} ₽</span>
              </button>
            ))}
          </div>
        </div>
        {!product.food&&(
          <div style={S.pdBlock}>
            <div style={S.blockLabel}>Дополнительно</div>
            <button onClick={()=>setShowSyrups(true)} style={{display:'flex',alignItems:'center',justifyContent:'space-between',background:C.cream,borderRadius:14,padding:14,marginBottom:10,width:'100%',border:syrup?`1.5px solid ${C.gold}`:'none',cursor:'pointer'}}>
              <div style={{display:'flex',alignItems:'center',gap:12}}>
                <div style={{width:42,height:42,borderRadius:21,background:C.border,display:'flex',alignItems:'center',justifyContent:'center'}}><span style={{fontSize:18}}>🍯</span></div>
                <div style={{textAlign:'left'}}>
                  <div style={{fontSize:15,fontWeight:600,color:C.brown}}>{syrup?syrup.name:'Выбрать сироп'}</div>
                  <div style={{fontSize:11,color:C.muted,marginTop:2}}>{syrup?'нажмите, чтобы изменить':'12 вкусов · 40 ₽'}</div>
                </div>
              </div>
              <div style={{display:'flex',alignItems:'center',gap:4}}>
                <span style={{fontSize:14,color:syrup?C.gold:C.muted,fontWeight:600}}>{syrup?`+${syrup.price} ₽`:'+40 ₽'}</span>
                <span style={{fontSize:20,color:C.muted}}>›</span>
              </div>
            </button>
            {product.extras.map(ex=>(
              <button key={ex.id} onClick={()=>setExtras(p=>({...p,[ex.id]:!p[ex.id]}))} style={{display:'flex',alignItems:'center',padding:'13px 14px',borderRadius:14,marginBottom:8,border:`1px solid ${extras[ex.id]?C.brown:C.border}`,background:extras[ex.id]?C.cream:C.card,width:'100%',cursor:'pointer'}}>
                <div style={{width:24,height:24,borderRadius:7,border:`2px solid ${extras[ex.id]?C.brown:C.border}`,background:extras[ex.id]?C.brown:'transparent',display:'flex',alignItems:'center',justifyContent:'center',marginRight:12,flexShrink:0}}>
                  {extras[ex.id]&&<span style={{color:'#fff',fontSize:12,fontWeight:800}}>✓</span>}
                </div>
                <span style={{flex:1,fontSize:15,color:C.brown,fontWeight:500,textAlign:'left'}}>{ex.name}</span>
                <span style={{fontSize:14,color:C.muted,fontWeight:600}}>+{ex.price} ₽</span>
              </button>
            ))}
          </div>
        )}
        <div style={{height:100}}/>
      </div>
      <div style={S.pdFooter}>
        <button onClick={()=>onAddToCart({product,volume:vol,extras:product.extras.filter(e=>extras[e.id]),syrup:product.food?null:syrup,price:total})} style={{...S.bigBtn,width:'100%'}}>
          <span style={S.bigBtnTxt}>Добавить в корзину  •  {total} ₽</span>
        </button>
      </div>
      {!product.food&&<SyrupModal visible={showSyrups} selected={syrup} onConfirm={setSyrup} onClose={()=>setShowSyrups(false)}/>}
    </div>
  )
}

// ── MENU TAB ──────────────────────────────────────────────────
function MenuTab({onProduct}){
  const [cat,setCat]=useState('Классика')
  const filtered=PRODUCTS.filter(p=>p.cat===cat)
  return(
    <div style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'10px 20px 6px',flexShrink:0}}>
        <button style={{width:44,height:44,display:'flex',alignItems:'center',justifyContent:'center',background:'none',border:'none',cursor:'pointer'}}><span style={{fontSize:22,color:C.brown}}>≡</span></button>
        <div style={{textAlign:'center'}}>
          <div style={{fontSize:14,fontWeight:900,color:C.brown,letterSpacing:3,lineHeight:1.2}}>GRAIN</div>
          <div style={{fontSize:14,fontWeight:900,color:C.brown,letterSpacing:3,lineHeight:1.2}}>CUP</div>
          <div style={{fontSize:7,color:C.muted,letterSpacing:2.5,marginTop:2}}>COFFEE ROASTERS</div>
        </div>
        <div style={{width:44}}/>
      </div>
      <div style={{fontSize:28,fontWeight:800,color:C.brown,padding:'10px 20px 12px',flexShrink:0}}>Наш кофе</div>
      <div className="scroll-x" style={{display:'flex',gap:8,padding:'0 16px 12px',flexShrink:0}}>
        {CATEGORIES.map(c=>(
          <button key={c} onClick={()=>setCat(c)} style={{padding:'8px 18px',borderRadius:22,border:`1.5px solid ${c===cat?C.brown:C.border}`,background:c===cat?C.brown:C.card,whiteSpace:'nowrap',flexShrink:0,cursor:'pointer'}}>
            <span style={{fontSize:13,fontWeight:600,color:c===cat?'#fff':C.muted}}>{c}</span>
          </button>
        ))}
        <div style={{width:12,flexShrink:0}}/>
      </div>
      <div className="scroll-y">
        {filtered.map(p=>(
          <button key={p.id} onClick={()=>onProduct(p)} style={{display:'flex',alignItems:'center',padding:'14px 20px',borderBottom:`1px solid ${C.border}`,width:'100%',background:'transparent',border:'none',borderBottom:`1px solid ${C.border}`,cursor:'pointer'}}>
            <img src={p.img} alt="" style={{width:80,height:80,borderRadius:14,objectFit:'cover',flexShrink:0}}/>
            <div style={{flex:1,marginLeft:14,textAlign:'left',minWidth:0}}>
              <div style={{fontSize:16,fontWeight:700,color:C.brown}}>{p.name}</div>
              <div style={{fontSize:12,color:C.muted,marginTop:3,lineHeight:1.5,overflow:'hidden',display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical'}}>{p.desc}</div>
              <div style={{fontSize:15,fontWeight:700,color:C.brown,marginTop:6}}>{p.vols.length>1?`от ${p.vols[0].p} ₽`:`${p.vols[0].p} ₽`}</div>
            </div>
            <div style={{width:38,height:38,borderRadius:19,background:C.brown,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginLeft:10}}>
              <span style={{color:'#fff',fontSize:24,lineHeight:1,fontWeight:300}}>+</span>
            </div>
          </button>
        ))}
        <div style={{height:24}}/>
      </div>
    </div>
  )
}

// ── ORDERS TAB ────────────────────────────────────────────────
const OST=[
  {label:'Принят',emoji:'📋',color:'#C8964E',sub:'Ваш заказ принят в работу'},
  {label:'Готовится',emoji:'☕',color:'#8B6914',sub:'Бариста готовит ваш кофе'},
  {label:'Готов!',emoji:'✅',color:'#3D7A5A',sub:'Забирайте ваш заказ!'},
]
function OrdersTab({activeOrder,onPickedUp,history}){
  const fmt=d=>{const t=new Date(d);return`${String(t.getDate()).padStart(2,'0')}.${String(t.getMonth()+1).padStart(2,'0')}  ${String(t.getHours()).padStart(2,'0')}:${String(t.getMinutes()).padStart(2,'0')}`}
  const st=activeOrder?OST[activeOrder.status]:null
  return(
    <div style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
      <div style={{padding:'18px 20px',borderBottom:`1px solid ${C.border}`,flexShrink:0}}>
        <div style={{fontSize:24,fontWeight:800,color:C.brown}}>Мои заказы</div>
      </div>
      <div className="scroll-y">
        {activeOrder&&st&&(
          <div style={{margin:'16px 20px 0',background:C.card,borderRadius:20,padding:18,border:`1.5px solid ${st.color}44`}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:6}}>
              <div style={{display:'flex',alignItems:'center',gap:8,background:`${st.color}22`,borderRadius:12,padding:'6px 12px'}}>
                <span style={{fontSize:16}}>{st.emoji}</span>
                <span style={{fontSize:15,fontWeight:800,color:st.color}}>{st.label}</span>
              </div>
              <span style={{fontSize:11,color:C.muted}}>{fmt(activeOrder.date)}</span>
            </div>
            <div style={{fontSize:13,color:C.muted,marginBottom:14}}>{st.sub}</div>
            <div style={{display:'flex',alignItems:'center',marginBottom:14}}>
              {OST.map((_,i)=>(
                <div key={i} style={{display:'flex',alignItems:'center',flex:i<OST.length-1?1:0}}>
                  <div style={{width:14,height:14,borderRadius:7,background:i<=activeOrder.status?st.color:C.border,flexShrink:0}}/>
                  {i<OST.length-1&&<div style={{flex:1,height:3,background:i<activeOrder.status?st.color:C.border,margin:'0 2px'}}/>}
                </div>
              ))}
            </div>
            {activeOrder.items.map((item,i)=>(
              <div key={i} style={{fontSize:13,color:C.brown,marginBottom:2}}>· {item.name}  {item.volume}  ×{item.qty}</div>
            ))}
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginTop:12}}>
              <span style={{fontSize:17,fontWeight:800,color:C.brown}}>{activeOrder.total} ₽</span>
              {activeOrder.status===2&&(
                <button onClick={onPickedUp} style={{background:C.green,borderRadius:12,padding:'9px 16px',border:'none',cursor:'pointer'}}>
                  <span style={{color:'#fff',fontWeight:700,fontSize:14}}>Забрал ✓</span>
                </button>
              )}
            </div>
          </div>
        )}
        {history.length>0&&(
          <>
            <div style={{fontSize:13,fontWeight:700,color:C.muted,textTransform:'uppercase',letterSpacing:1,padding:'24px 20px 4px'}}>История заказов</div>
            {[...history].reverse().map(order=>(
              <div key={order.id} style={{margin:'0 20px 12px',background:C.card,borderRadius:16,padding:16,border:`1px solid ${C.border}`}}>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:10}}>
                  <span style={{fontSize:13,color:C.muted}}>{fmt(order.date)}</span>
                  <div style={{background:'#EBF5EF',borderRadius:8,padding:'3px 10px'}}><span style={{fontSize:12,color:C.green,fontWeight:700}}>Выполнен</span></div>
                </div>
                {order.items.map((item,i)=>(
                  <div key={i} style={{fontSize:13,color:C.brown,marginBottom:2}}>{item.name}  ·  {item.volume}  ×  {item.qty}</div>
                ))}
                <div style={{display:'flex',alignItems:'center',gap:12,marginTop:10}}>
                  <span style={{fontSize:16,fontWeight:800,color:C.brown}}>{order.total} ₽</span>
                  {order.bonusEarned>0&&<span style={{fontSize:12,color:C.green,fontWeight:600}}>+{order.bonusEarned} б</span>}
                  {order.bonusSpent>0&&<span style={{fontSize:12,color:'#B04040',fontWeight:600}}>−{order.bonusSpent} б</span>}
                </div>
              </div>
            ))}
          </>
        )}
        {!activeOrder&&history.length===0&&(
          <div style={{display:'flex',flexDirection:'column',alignItems:'center',padding:'80px 40px',gap:8}}>
            <span style={{fontSize:56}}>🧾</span>
            <span style={{fontSize:18,color:C.muted,fontWeight:600}}>Заказов пока нет</span>
            <span style={{fontSize:13,color:C.muted,textAlign:'center'}}>После первого заказа история появится здесь</span>
          </div>
        )}
        <div style={{height:24}}/>
      </div>
    </div>
  )
}

// ── PROFILE TAB ───────────────────────────────────────────────
function ProfileTab({authUser,bonusBalance,history,onUpdateName,onLogout}){
  const [editOpen,setEditOpen]=useState(false)
  const [newName,setNewName]=useState(authUser.name)
  const save=()=>{if(newName.trim()){onUpdateName(newName.trim());setEditOpen(false)}}
  return(
    <div style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
      <div style={{padding:'18px 20px',borderBottom:`1px solid ${C.border}`,flexShrink:0}}>
        <div style={{fontSize:24,fontWeight:800,color:C.brown}}>Профиль</div>
      </div>
      <div className="scroll-y">
        <div style={{display:'flex',alignItems:'center',margin:'20px 20px 0',background:C.card,borderRadius:18,padding:18,border:`1px solid ${C.border}`}}>
          <div style={{width:56,height:56,borderRadius:28,background:C.cream,display:'flex',alignItems:'center',justifyContent:'center',marginRight:16,flexShrink:0}}><span style={{fontSize:26}}>👤</span></div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:18,fontWeight:700,color:C.brown}}>{authUser.name}</div>
            <div style={{fontSize:13,color:C.muted,marginTop:3}}>{authUser.phone}</div>
          </div>
          <button onClick={()=>{setNewName(authUser.name);setEditOpen(true)}} style={{padding:8,background:'none',border:'none',cursor:'pointer'}}><span style={{fontSize:18}}>✏️</span></button>
        </div>
        <div style={{margin:'14px 20px 0',background:C.brown,borderRadius:20,padding:22}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
            <div>
              <div style={{fontSize:10,color:'rgba(255,255,255,0.6)',letterSpacing:1.5,fontWeight:700,marginBottom:6}}>БОНУСНЫЙ БАЛАНС</div>
              <div style={{fontSize:52,fontWeight:900,color:'#fff',lineHeight:1.05}}>{bonusBalance}</div>
              <div style={{fontSize:13,color:'rgba(255,255,255,0.65)',marginTop:2}}>баллов</div>
            </div>
            <span style={{fontSize:44,opacity:0.22}}>☕</span>
          </div>
          <div style={{height:1,background:'rgba(255,255,255,0.15)',margin:'16px 0'}}/>
          {['🎁  5% кэшбек с каждого заказа','💸  Оплата баллами на полную стоимость позиции','⏳  Баллы сгорают через 6 месяцев без заказов'].map((r,i)=>(
            <div key={i} style={{fontSize:13,color:'rgba(255,255,255,0.75)',lineHeight:1.6,marginBottom:4}}>{r}</div>
          ))}
        </div>
        <div style={{display:'flex',margin:'14px 20px 0',background:C.card,borderRadius:16,border:`1px solid ${C.border}`,overflow:'hidden'}}>
          {[{num:history.length,label:'заказов'},{num:history.reduce((s,o)=>s+o.total,0)+' ₽',label:'потрачено'},{num:history.reduce((s,o)=>s+o.bonusEarned,0),label:'заработано б'}].map((st,i,arr)=>(
            <div key={i} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',padding:'16px 8px',borderRight:i<arr.length-1?`1px solid ${C.border}`:'none'}}>
              <span style={{fontSize:17,fontWeight:800,color:C.brown}}>{st.num}</span>
              <span style={{fontSize:11,color:C.muted,marginTop:3}}>{st.label}</span>
            </div>
          ))}
        </div>
        <button onClick={onLogout} style={{display:'flex',alignItems:'center',justifyContent:'center',margin:'14px 20px 0',borderRadius:16,border:`1.5px solid ${C.border}`,padding:16,background:C.card,width:'calc(100% - 40px)',cursor:'pointer'}}>
          <span style={{fontSize:15,color:C.red,fontWeight:600}}>Выйти из аккаунта</span>
        </button>
        <div style={{height:24}}/>
      </div>
      {editOpen&&(
        <div style={{position:'absolute',inset:0,background:'rgba(0,0,0,0.4)',display:'flex',alignItems:'center',justifyContent:'center',padding:'0 32px',zIndex:50}} onClick={()=>setEditOpen(false)}>
          <div onClick={e=>e.stopPropagation()} style={{background:C.bg,borderRadius:20,padding:24,width:'100%'}}>
            <div style={{fontSize:18,fontWeight:800,color:C.brown,marginBottom:16}}>Изменить имя</div>
            <input value={newName} onChange={e=>setNewName(e.target.value)} autoFocus maxLength={30} placeholder="Ваше имя"
              style={{border:`1.5px solid ${C.border}`,borderRadius:12,height:52,width:'100%',padding:'0 16px',fontSize:16,color:C.brown,background:C.card,marginBottom:20,outline:'none'}}/>
            <div style={{display:'flex',gap:12}}>
              <button onClick={()=>setEditOpen(false)} style={{flex:1,border:`1.5px solid ${C.border}`,borderRadius:14,padding:14,background:'none',cursor:'pointer'}}>
                <span style={{fontSize:15,color:C.muted,fontWeight:600}}>Отмена</span>
              </button>
              <button onClick={save} disabled={!newName.trim()} style={{flex:1,background:C.brown,borderRadius:14,padding:14,border:'none',cursor:'pointer',opacity:newName.trim()?1:0.4}}>
                <span style={{fontSize:15,color:'#fff',fontWeight:700}}>Сохранить</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ── CART SCREEN ───────────────────────────────────────────────
function CartScreen({cart,onBack,onUpdateQty,onCheckout}){
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0)
  return(
    <div style={{flex:1,display:'flex',flexDirection:'column',background:C.bg}}>
      <div style={S.screenHeader}>
        <button onClick={onBack} style={S.backBtn}><span style={{fontSize:30,color:C.brown,fontWeight:300}}>‹</span></button>
        <span style={S.screenTitle}>Корзина</span>
        {cart.length>0?<button onClick={()=>onUpdateQty(null,0,true)} style={{background:'none',border:'none',cursor:'pointer'}}><span style={{fontSize:14,color:C.gold,fontWeight:600}}>Очистить</span></button>:<div style={{width:64}}/>}
      </div>
      {cart.length===0?(
        <div style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:8}}>
          <span style={{fontSize:56}}>☕</span>
          <span style={{fontSize:18,color:C.muted,fontWeight:600}}>Корзина пуста</span>
          <button onClick={onBack} style={{...S.bigBtn,marginTop:16,padding:'18px 40px'}}><span style={S.bigBtnTxt}>Перейти в меню</span></button>
        </div>
      ):(
        <>
          <div className="scroll-y">
            <div style={{fontSize:11,color:C.muted,textAlign:'right',padding:'8px 20px',fontStyle:'italic'}}>← потяни влево чтобы удалить</div>
            {cart.map((item,idx)=>(
              <SwipeCartItem key={idx} item={item} idx={idx} onDelete={()=>onUpdateQty(idx,0)} onQtyChange={onUpdateQty}/>
            ))}
            <div style={{height:20}}/>
          </div>
          <div style={{padding:'16px 20px',borderTop:`1px solid ${C.border}`,background:C.bg,flexShrink:0}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:16}}>
              <span style={{fontSize:15,color:C.muted,fontWeight:500}}>Итого</span>
              <span style={{fontSize:22,fontWeight:800,color:C.brown}}>{total} ₽</span>
            </div>
            <button onClick={onCheckout} style={{...S.bigBtn,width:'100%'}}><span style={S.bigBtnTxt}>Оформить заказ</span></button>
          </div>
        </>
      )}
    </div>
  )
}

// ── CHECKOUT SCREEN ───────────────────────────────────────────
function CheckoutScreen({cart,bonusBalance,onBack,onConfirm}){
  const [redeemed,setRedeemed]=useState(new Set())
  const usedExcept=ex=>[...redeemed].filter(i=>i!==ex).reduce((s,i)=>s+cart[i].price*cart[i].qty,0)
  const toggle=idx=>{
    const cost=cart[idx].price*cart[idx].qty,n=new Set(redeemed)
    if(n.has(idx))n.delete(idx)
    else if(bonusBalance-usedExcept(idx)>=cost)n.add(idx)
    setRedeemed(n)
  }
  const redTotal=[...redeemed].reduce((s,i)=>s+cart[i].price*cart[i].qty,0)
  const sub=cart.reduce((s,i)=>s+i.price*i.qty,0)
  const cash=sub-redTotal
  const cashback=Math.floor(cash*0.05)
  return(
    <div style={{flex:1,display:'flex',flexDirection:'column',background:C.bg}}>
      <div style={S.screenHeader}>
        <button onClick={onBack} style={S.backBtn}><span style={{fontSize:30,color:C.brown,fontWeight:300}}>‹</span></button>
        <span style={S.screenTitle}>Оформление</span>
        <div style={{width:64}}/>
      </div>
      <div className="scroll-y">
        <div style={S.pdBlock}>
          <div style={S.blockLabel}>Состав заказа</div>
          {cart.map((item,idx)=>{
            const lc=item.price*item.qty,on=redeemed.has(idx),can=bonusBalance-usedExcept(idx)>=lc
            return(
              <div key={idx} style={{marginBottom:12}}>
                <div style={{display:'flex',alignItems:'center'}}>
                  <img src={item.product.img} alt="" style={{width:52,height:52,borderRadius:10,objectFit:'cover',flexShrink:0}}/>
                  <div style={{flex:1,marginLeft:12,minWidth:0}}>
                    <div style={{fontSize:15,fontWeight:700,color:C.brown}}>{item.product.name}</div>
                    <div style={{fontSize:12,color:C.muted,marginTop:2}}>{item.volume.ml}  ×  {item.qty}</div>
                  </div>
                  <span style={{fontSize:15,fontWeight:700,color:on?C.muted:C.brown,textDecoration:on?'line-through':'none'}}>{lc} ₽</span>
                </div>
                {(can||on)&&(
                  <button onClick={()=>toggle(idx)} style={{marginTop:8,borderRadius:10,border:`1.5px solid ${on?C.gold:C.border}`,padding:'9px 14px',background:on?'#FFF8EE':'transparent',cursor:'pointer'}}>
                    <span style={{fontSize:13,color:on?C.gold:C.muted,fontWeight:600}}>{on?`✓ Списано ${lc} баллов`:`🎁 Списать ${lc} баллов`}</span>
                  </button>
                )}
              </div>
            )
          })}
        </div>
        <div style={S.pdBlock}>
          <div style={S.blockLabel}>Бонусный счёт</div>
          <div style={{background:C.cream,borderRadius:14,padding:16,display:'flex',flexDirection:'column',gap:10}}>
            {[{l:'Баланс сейчас',v:`${bonusBalance} б`,c:C.brown},redTotal>0&&{l:'Спишется',v:`−${redTotal} б`,c:'#B04040'},cashback>0&&{l:'Начислится (5%)',v:`+${cashback} б`,c:C.green}].filter(Boolean).map((r,i)=>(
              <div key={i} style={{display:'flex',justifyContent:'space-between'}}>
                <span style={{fontSize:14,color:C.muted}}>{r.l}</span>
                <span style={{fontSize:14,fontWeight:700,color:r.c}}>{r.v}</span>
              </div>
            ))}
            <div style={{display:'flex',justifyContent:'space-between',paddingTop:10,marginTop:4,borderTop:`1px solid ${C.border}`}}>
              <span style={{fontSize:14,color:C.brown,fontWeight:700}}>Будет после заказа</span>
              <span style={{fontSize:14,fontWeight:800,color:C.brown}}>{bonusBalance-redTotal+cashback} б</span>
            </div>
          </div>
        </div>
        <div style={S.pdBlock}>
          {[['Стоимость',`${sub} ₽`,C.muted],redTotal>0&&['Бонусы',`−${redTotal} ₽`,'#B04040']].filter(Boolean).map(([l,v,c],i)=>(
            <div key={i} style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
              <span style={{fontSize:15,color:C.muted}}>{l}</span>
              <span style={{fontSize:15,fontWeight:700,color:c}}>{v}</span>
            </div>
          ))}
          <div style={{display:'flex',justifyContent:'space-between',marginTop:10,paddingTop:10,borderTop:`1px solid ${C.border}`}}>
            <span style={{fontSize:18,fontWeight:800,color:C.brown}}>К оплате</span>
            <span style={{fontSize:22,fontWeight:900,color:C.brown}}>{cash} ₽</span>
          </div>
        </div>
        <div style={{height:100}}/>
      </div>
      <div style={S.pdFooter}>
        <button onClick={()=>onConfirm({redeemedTotal:redTotal,cashTotal:cash,cashback})} style={{...S.bigBtn,width:'100%'}}>
          <span style={S.bigBtnTxt}>Подтвердить заказ  •  {cash} ₽</span>
        </button>
      </div>
    </div>
  )
}

// ── ROOT APP ──────────────────────────────────────────────────
export default function App(){
  const [authUser,setAuthUser]=useState(null)
  const [screen,setScreen]=useState('splash')
  const [tab,setTab]=useState('menu')
  const [selP,setSelP]=useState(null)
  const [cart,setCart]=useState([])
  const [bonus,setBonus]=useState(320)
  const [history,setHistory]=useState([])
  const [activeOrder,setActiveOrder]=useState(null)

  useEffect(()=>{
    if(!activeOrder||activeOrder.status>=2)return
    const t=setTimeout(()=>setActiveOrder(p=>p?{...p,status:p.status+1}:null),activeOrder.status===0?3000:4000)
    return()=>clearTimeout(t)
  },[activeOrder?.status,activeOrder?.id])

  const addToCart=item=>setCart(p=>[...p,{...item,qty:1}])
  const updateQty=(idx,qty,clearAll)=>{
    if(clearAll){setCart([]);return}
    if(qty<=0)setCart(p=>p.filter((_,i)=>i!==idx))
    else setCart(p=>p.map((it,i)=>i===idx?{...it,qty}:it))
  }
  const confirmOrder=({redeemedTotal,cashTotal,cashback})=>{
    const order={id:Date.now(),date:new Date(),status:0,items:cart.map(it=>({name:it.product.name,volume:it.volume.ml,qty:it.qty})),total:cashTotal,bonusSpent:redeemedTotal,bonusEarned:cashback}
    setBonus(p=>p-redeemedTotal+cashback)
    setActiveOrder(order)
    setCart([])
    setScreen('main')
    setTab('orders')
  }
  const cartCount=cart.reduce((s,i)=>s+i.qty,0)

  const render=()=>{
    if(!authUser){
      if(screen==='splash')return <SplashScreen onStart={()=>setScreen('auth')}/>
      return <AuthScreen onAuth={u=>{setAuthUser(u);setScreen('main')}}/>
    }
    if(screen==='product'&&selP)return <ProductScreen product={selP} onBack={()=>setScreen('main')} onAddToCart={item=>{addToCart(item);setScreen('main')}}/>
    if(screen==='cart')return <CartScreen cart={cart} onBack={()=>setScreen('main')} onUpdateQty={updateQty} onCheckout={()=>setScreen('checkout')}/>
    if(screen==='checkout')return <CheckoutScreen cart={cart} bonusBalance={bonus} onBack={()=>setScreen('cart')} onConfirm={confirmOrder}/>
    return(
      <>
        <div style={{flex:1,overflow:'hidden',display:'flex',flexDirection:'column'}}>
          {tab==='menu'&&<MenuTab onProduct={p=>{setSelP(p);setScreen('product')}}/>}
          {tab==='orders'&&<OrdersTab activeOrder={activeOrder} onPickedUp={()=>{if(activeOrder){setHistory(p=>[...p,activeOrder]);setActiveOrder(null)}}} history={history}/>}
          {tab==='profile'&&<ProfileTab authUser={authUser} bonusBalance={bonus} history={history} onUpdateName={n=>setAuthUser(p=>({...p,name:n}))} onLogout={()=>{setAuthUser(null);setCart([]);setActiveOrder(null);setScreen('splash')}}/>}
        </div>
        {cartCount>0&&(
          <button onClick={()=>setScreen('cart')} style={{position:'absolute',bottom:80,left:20,right:20,background:C.brown,borderRadius:18,padding:'14px 20px',display:'flex',alignItems:'center',justifyContent:'space-between',boxShadow:`0 4px 20px rgba(30,15,5,0.4)`,border:'none',cursor:'pointer'}}>
            <span style={{color:'#fff',fontSize:15,fontWeight:700}}>🛒  Корзина  ·  {cartCount}</span>
            <span style={{color:'rgba(255,255,255,0.8)',fontSize:15,fontWeight:600}}>{cart.reduce((s,i)=>s+i.price*i.qty,0)} ₽</span>
          </button>
        )}
        <BottomNav active={tab} onTab={setTab}/>
      </>
    )
  }
  return <div className="app-shell" style={{display:'flex',flexDirection:'column'}}>{render()}</div>
}

// ── SHARED STYLES ─────────────────────────────────────────────
const S={
  pdBlock:{padding:'18px 20px',borderBottom:`1px solid ${C.border}`},
  blockLabel:{fontSize:11,fontWeight:700,color:C.muted,textTransform:'uppercase',letterSpacing:1,marginBottom:14},
  pdFooter:{padding:'16px 20px',borderTop:`1px solid ${C.border}`,background:C.bg,flexShrink:0},
  screenHeader:{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'14px 20px',borderBottom:`1px solid ${C.border}`,flexShrink:0},
  screenTitle:{fontSize:18,fontWeight:800,color:C.brown},
  backBtn:{background:'none',border:'none',cursor:'pointer'},
  bigBtn:{background:C.brown,borderRadius:18,padding:'18px 24px',display:'flex',alignItems:'center',justifyContent:'center',border:'none',cursor:'pointer'},
  bigBtnTxt:{color:'#fff',fontSize:16,fontWeight:700},
  overlay:{position:'absolute',inset:0,background:'rgba(0,0,0,0.48)',display:'flex',flexDirection:'column',justifyContent:'flex-end',zIndex:100},
  sheet:{background:C.bg,borderRadius:'26px 26px 0 0',paddingBottom:32},
  radio:{width:22,height:22,borderRadius:11,border:`2px solid ${C.border}`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0},
  radioOn:{borderColor:C.brown},
  radioDot:{width:10,height:10,borderRadius:5,background:C.brown},
  qtyBtn:{width:30,height:30,borderRadius:15,border:`1.5px solid ${C.border}`,display:'flex',alignItems:'center',justifyContent:'center',background:'transparent',cursor:'pointer'},
  qtyBtnTxt:{fontSize:18,color:C.brown,lineHeight:1},
}
