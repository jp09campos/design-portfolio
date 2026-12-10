'use client'
import {useEffect,useState} from 'react'
import {usePathname} from 'next/navigation'
import Link from 'next/link'
export default function CaseStudyNav(){
 const path=usePathname()
 const [active,setActive]=useState('')
 const [items,setItems]=useState<{id:string;label:string}[]>([])
 useEffect(()=>{setItems(Array.from(document.querySelectorAll<HTMLElement>('.project-experience section[id], .project-experience details[id]')).map(el=>({id:el.id,label:el.id==='case-summary'?'Summary':el.querySelector('summary,h2,h3')?.textContent?.trim()||el.id})).filter(x=>x.label&&x.id!=='next'))},[path])
 useEffect(()=>{let frame=0;const update=()=>{frame=0;const nodes=items.map(i=>document.getElementById(i.id)).filter((el):el is HTMLElement=>!!el);const visible=nodes.filter(el=>el.getBoundingClientRect().top<=150);setActive(visible[visible.length-1]?.id||nodes[0]?.id||'')};const scroll=()=>{if(!frame)frame=requestAnimationFrame(update)};update();window.addEventListener('scroll',scroll,{passive:true});return()=>{window.removeEventListener('scroll',scroll);cancelAnimationFrame(frame)}},[items])
 return <nav aria-label="Case study navigation" className="editorial-nav"><div className="editorial-top"><Link href="/#projects" className="shrink-0 font-semibold">← Work</Link><Link href="/#contact" className="shrink-0 rounded-full bg-white text-black px-4 py-2">Hire me</Link></div><div className="editorial-tabs">{items.map(i=><a key={i.id} href={'#'+i.id} aria-current={active===i.id?'location':undefined} className="shrink-0 max-w-[15rem] truncate rounded-full px-3 py-2 hover:bg-white/10" onClick={()=>{const el=document.getElementById(i.id);if(el instanceof HTMLDetailsElement)el.open=true}}>{i.label}</a>)}</div></nav>
}
