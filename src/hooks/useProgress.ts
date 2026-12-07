import { useEffect, useState } from 'react';
export type Progress = { unlocked: number; completed: number[]; bestScores: Record<number, number>; stars: Record<number, number> };
const KEY='frog-adventure-progress-v1';
const initial: Progress={unlocked:1,completed:[],bestScores:{},stars:{}};
export function useProgress(){const [progress,setProgress]=useState<Progress>(()=>{try{const raw=localStorage.getItem(KEY);return raw?{...initial,...JSON.parse(raw)}:initial}catch{return initial}});
useEffect(()=>{localStorage.setItem(KEY,JSON.stringify(progress))},[progress]);
function finish(level:number,score:number,stars:number){setProgress(p=>({unlocked:Math.max(p.unlocked,Math.min(50,level+1)),completed:p.completed.includes(level)?p.completed:[...p.completed,level],bestScores:{...p.bestScores,[level]:Math.max(p.bestScores[level]||0,score)},stars:{...p.stars,[level]:Math.max(p.stars[level]||0,stars)}}))}
function reset(){setProgress(initial);localStorage.removeItem(KEY)}
return {progress,finish,reset};}