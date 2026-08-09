import type { LucideIcon } from "lucide-react";
export interface Stat { label:string; value:string; detail:string; trend?:string; icon:LucideIcon; tone:"blue"|"gold"|"green"|"purple" }
export interface Course { subject:string; teacher:string; schedule:string; progress:number; icon:LucideIcon; tone:"blue"|"gold"|"green" }
export interface ScheduleItem { time:string; period:string; subject:string; teacher:string; room:string; tone:"blue"|"gold"|"green"; status?:"current"|"next" }
export interface Assignment { day:string; month:string; title:string; subject:string; status:"Hoy"|"Mañana"|"Próxima"; tone:"red"|"gold"|"blue" }
