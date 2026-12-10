'use client'
import {useEffect,useState} from 'react'
import {usePathname} from 'next/navigation'
import Link from 'next/link'
export default function CaseStudyNav(){
 const path=usePathname()
 const [items,setItems]=useState<{id:string;label:string}[]>([])
 useEffect(()=>{setItems(Array.from(document.querySelectorAll<HTMLElement>('.project-experience section[id], .project-experience details[id]')).map(el=>({id:el.id,label:el.id==='case-summary'?'Summary':el.querySelector('summary,h2,h3')?.textContent?.trim()||el.id})).filter(x=>x.label&&x.id!=='next'))},[path])
 return <nav aria-label="Case study navigation" className="editorial-nav"><div className="editorial-top"><Link href="/#projects" className="shrink-0 font-semibold">← Work</Link><Link href="/#contact" className="shrink-0 rounded-full bg-white text-black px-4 py-2">Hire me</Link></div><div className="editorial-tabs">{items.map(i=><a key={i.id} href={'#'+i.id} className="shrink-0 max-w-[15rem] truncate rounded-full px-3 py-2 hover:bg-white/10" onClick={()=>{const el=document.getElementById(i.id);if(el instanceof HTMLDetailsElement)el.open=true}}>{i.label}</a>)}</div></nav>
}
